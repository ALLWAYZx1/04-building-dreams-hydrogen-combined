import type {ActionFunctionArgs} from "react-router";
import {buildSafeCompletion, evaluateSafety} from "../lib/crisis.server";
import {COMPANION_INSTRUCTIONS} from "../lib/companion-instructions.server";

function json(body: unknown, init: ResponseInit = {}) {
  const headers = new Headers(init.headers);
  headers.set("Cache-Control", "no-store");
  headers.set("Pragma", "no-cache");
  return Response.json(body, {...init, headers});
}

type Role = "user" | "assistant";
interface ChatMessage { role: Role; content: string; }
interface ChatRequestBody { messages?: ChatMessage[]; }

const MAX_MESSAGE_CHARS = 2000;
const MAX_TURNS = 40;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 20;
const rateBuckets = new Map<string, {count: number; resetAt: number}>();

const HUMAN_HELP = "The companion is briefly unavailable. A person can always help: call or text 988. For immediate danger, call 911. Human contact: Buildingdreams@weriseabove.life.";
// Bare "ice" (ice cream) and bare "visa" (Visa card) are everyday words and
// must not reject a message or wipe the conversation. Only status-specific
// phrasing, or uppercase ICE as an agency reference, is rejected pre-model.
const PROTECTED_STATUS_DATA = /\b(?:immigration|immigrant|undocumented|green card|asylum|citizenship|work permit|DACA|deportation|visa\s+(?:application|status|interview|appointment|renewal|extension|overstay|expired)|ICE\s+(?:agents?|officers?|raid|detention|checkpoint))\b/i;
const PROTECTED_AGENCY = /\bICE\b/;
function hasProtectedStatusData(text: string): boolean {
  return PROTECTED_STATUS_DATA.test(text) || PROTECTED_AGENCY.test(text);
}

function clientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  // Proxies append to X-Forwarded-For, so the last hop is the address the
  // platform proxy actually saw; the first hop is client-spoofable.
  if (forwarded) return forwarded.split(",").at(-1)?.trim() || "unknown";
  return "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (rateBuckets.size > 1000) {
    for (const [key, bucket] of rateBuckets) {
      if (now > bucket.resetAt) rateBuckets.delete(key);
    }
  }
  const bucket = rateBuckets.get(ip);
  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(ip, {count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS});
    return false;
  }
  bucket.count += 1;
  return bucket.count > RATE_LIMIT_MAX;
}

export async function action({request}: ActionFunctionArgs) {
  if (request.method !== "POST") {
    return json({error: "Method not allowed."}, {status: 405, headers: {Allow: "POST"}});
  }

  // Same-origin only (ported from PREZZURE AI chat PR #52, 2026-12-19
  // ruling: chatbot lives in Building Dreams, store has no chat).
  // Reject cross-site posts when Origin is present.
  const origin = request.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).host !== new URL(request.url).host) {
        return json({error: "Cross-origin chat is not allowed."}, {status: 403});
      }
    } catch {
      return json({error: "Bad origin."}, {status: 403});
    }
  }

  let body: ChatRequestBody;
  try {
    body = await request.json();
  } catch {
    return json({error: "Invalid request body."}, {status: 400});
  }
  if (!body || typeof body !== "object" || !Array.isArray(body.messages) || body.messages.length === 0) {
    return json({error: "Please send a message to begin."}, {status: 400});
  }
  if (body.messages.length > MAX_TURNS) {
    return json({error: "Please start a new conversation to continue."}, {status: 400});
  }

  const messages: ChatMessage[] = [];
  for (const message of body.messages) {
    if (!message || typeof message !== "object" ||
        (message.role !== "user" && message.role !== "assistant") ||
        typeof message.content !== "string") {
      return json({error: "Invalid message format."}, {status: 400});
    }
    const content = message.content.trim().slice(0, MAX_MESSAGE_CHARS);
    if (content) messages.push({role: message.role, content});
  }
  if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
    return json({error: "Please send a message to continue."}, {status: 400});
  }

  if (messages.some((message) => message.role === "user" && hasProtectedStatusData(message.content))) {
    return json(
      {error: "Please do not share immigration, visa, or documentation details here. Send a general question without those details, or contact Buildingdreams@weriseabove.life for human support."},
      {status: 400, headers: {"X-Prezzure-Protected-Data": "rejected"}},
    );
  }

  const safetyDecisions = messages
    .filter((message) => message.role === "user")
    .map((message) => evaluateSafety({
      text: message.content,
      locale: request.headers.get("accept-language") ?? undefined,
    }));
  const safetyDecision =
    safetyDecisions.find((decision) => decision.action === "stop_and_surface" && decision.responseKey === "minor_safety") ??
    safetyDecisions.find((decision) => decision.action === "stop_and_surface" && decision.responseKey === "emergency") ??
    safetyDecisions.find((decision) => decision.action === "stop_and_surface" && decision.responseKey === "self_harm") ??
    safetyDecisions.find((decision) => decision.action === "offer_resources");

  if (safetyDecision && safetyDecision.action !== "continue") {
    return json(
      {reply: buildSafeCompletion(safetyDecision)},
      {headers: {"X-Prezzure-Safety": "stop"}},
    );
  }

  // Kill switch (ported from PR #52): PREZZURE_CHAT_ENABLED=0 pauses model
  // replies only. Crisis/protected-data gates above already ran, so 988/911
  // safe completions still return while chat is paused.
  if (process.env.PREZZURE_CHAT_ENABLED === "0") {
    return json({error: HUMAN_HELP}, {status: 503});
  }

  if (isRateLimited(clientIp(request))) {
    return json({error: HUMAN_HELP}, {status: 429});
  }

  const apiKey = process.env.PERPLEXITY_API_KEY;
  if (!apiKey) {
    // Name only, never the value: lets Render logs distinguish a missing
    // env var from a provider failure without exposing any secret.
    console.error("chat unavailable: PERPLEXITY_API_KEY is not set");
    return json({error: HUMAN_HELP}, {status: 503});
  }

  try {
    // Perplexity Orchestrator API (direct model access, own prompts):
    // Agent API /v1/agent returned HTTP 403 for this org on
    // perplexity/glm-5.3-flash (2026-12-19) even though the model is
    // listed there; org API-access settings can exclude Agent models.
    // Orchestrator serves open-weight models at every usage tier, and
    // glm-5.3-flash is Tier 0 there ($0.15/$0.50 per 1M in/out).
    // No tools/search: companion answers from instructions only, so no
    // search/tool fees. reasoning_effort "none" is GLM's lowest setting
    // (0 reasoning tokens on most short prompts). Stateless: full
    // history replayed per request, nothing stored server-side.
    const response = await fetch(
      "https://api.perplexity.ai/orchestrator/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: process.env.PERPLEXITY_MODEL || "perplexity/glm-5.3-flash",
          messages: [
            {role: "system", content: COMPANION_INSTRUCTIONS},
            ...messages,
          ],
          max_tokens: 600,
          reasoning_effort: "none",
        }),
        signal: AbortSignal.timeout(15_000),
      },
    );

    if (!response.ok) {
      // Provider error message only (truncated): names tier/access/model
      // causes in Render logs. Never logs user text or the key.
      const detail = await response.text().catch(() => "");
      console.error(
        `chat provider error: HTTP ${response.status} ${detail.slice(0, 200)}`,
      );
      return json({error: HUMAN_HELP}, {status: 502});
    }
    const payload: unknown = await response.json();
    const choices = payload && typeof payload === "object"
      ? (payload as {choices?: unknown}).choices
      : undefined;
    let content = "";
    if (Array.isArray(choices) && choices[0] && typeof choices[0] === "object") {
      const message = (choices[0] as {message?: unknown}).message;
      if (message && typeof message === "object") {
        const text = (message as {content?: unknown}).content;
        if (typeof text === "string") content = text;
      }
    }

    if (!content.trim()) {
      return json({error: HUMAN_HELP}, {status: 502});
    }
    return json({reply: content.trim()});
  } catch (error) {
    console.error(`chat provider request failed: ${error instanceof Error ? error.name : "unknown"}`);
    return json({error: HUMAN_HELP}, {status: 502});
  }
}

export function loader() {
  return json({error: "Method not allowed."}, {status: 405, headers: {Allow: "POST"}});
}
