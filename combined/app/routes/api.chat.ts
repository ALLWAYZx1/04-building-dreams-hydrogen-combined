function json(body: unknown, init: ResponseInit = {}) {
  const headers = new Headers(init.headers);
  headers.set("Cache-Control", "no-store");
  return Response.json(body, {...init, headers});
}
import type {ActionFunctionArgs} from "react-router";

/** Ported original chat validation; mock-only, no storage or external AI calls. */

type Role = "user" | "assistant";

interface ChatMessage {
  role: Role;
  content: string;
}

interface CompanionProfile {
  name?: string;
  personality?: string;
  userName?: string;
}

interface ChatRequestBody {
  messages?: ChatMessage[];
  companion?: CompanionProfile;
}

const MAX_MESSAGE_CHARS = 2000;
const MAX_TURNS = 40;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 20;

// NOTE: in-memory only — resets per server instance. Fine for a Phase 1
// preview; use a shared store (e.g. Upstash/Vercel KV) before public launch.
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function clientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const bucket = rateBuckets.get(ip);
  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  bucket.count += 1;
  return bucket.count > RATE_LIMIT_MAX;
}

function mockReply(messages: ChatMessage[], c: CompanionProfile): string {
  const lastUser = [...messages].reverse().find((m) => m.role === "user");
  const name = (typeof c.name === "string" && c.name ? c.name : "your buddy").slice(0, 40);
  const snippet = (lastUser?.content || "").slice(0, 120);
  return (
    `[Preview mode — no AI model connected yet] Hey, it's ${name}. ` +
    (snippet
      ? `I heard you: "${snippet}". This is a mock reply, not an AI response.`
      : "This is a mock reply, not an AI response.")
  );
}

export async function action({request: req}: ActionFunctionArgs) {
  if (req.method !== "POST") return json({error: "Method not allowed."}, {status: 405, headers: {Allow: "POST"}});
  try {
    if (isRateLimited(clientIp(req))) {
      return json(
        { error: "Too many requests. Please wait a moment and try again." },
        { status: 429 }
      );
    }

    let body: ChatRequestBody;
    try {
      body = await req.json();
    } catch {
      return json({ error: "Invalid request body." }, { status: 400 });
    }

    if (!body || typeof body !== "object") return json({error: "Invalid request body."}, {status: 400});
    const raw = Array.isArray(body.messages) ? body.messages : [];
    if (raw.length === 0) {
      return json({ error: "No messages provided." }, { status: 400 });
    }
    if (raw.length > MAX_TURNS) {
      return json(
        { error: `Please keep the conversation under ${MAX_TURNS} messages for now.` },
        { status: 400 }
      );
    }

    const messages: ChatMessage[] = [];
    for (const m of raw) {
      if (!m || typeof m !== "object" || (m.role !== "user" && m.role !== "assistant") || typeof m.content !== "string") {
        return json({ error: "Invalid message format." }, { status: 400 });
      }
      const content = m.content.trim().slice(0, MAX_MESSAGE_CHARS);
      if (!content) continue;
      messages.push({ role: m.role, content });
    }
    if (messages.length === 0) {
      return json({ error: "Message was empty." }, { status: 400 });
    }

    const rawCompanion = body.companion;
    const companion: CompanionProfile =
      rawCompanion && typeof rawCompanion === "object" ? rawCompanion : {};

    // Combined prototype never sends participant content to an external provider.
    // Re-enable live AI only after consent, privacy, and crisis-handling approval.
    return json({ reply: mockReply(messages, companion), mock: true });

  } catch (err) {
    // Log server-side only; the client gets a generic message.
    console.error("Mock chat request failed");
    return json(
      { error: "Something went wrong reaching the companion. Please try again." },
      { status: 502 }
    );
  }
}

export function loader() { return json({error: "Method not allowed."}, {status: 405, headers: {Allow: "POST"}}); }
