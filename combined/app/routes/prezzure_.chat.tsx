import originalStyles from "../styles/original.css?url";
export const links = () => [{rel: "stylesheet", href: originalStyles}];


import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router";

/**
 * /prezzure/chat — Phase 1 companion chat.
 *
 * Conversation state is session-only (useState). Nothing is persisted.
 * Memory controls arrive in a later phase; this page must not claim
 * otherwise.
 */

type Role = "user" | "assistant";
interface Message {
  id: number;
  role: Role;
  content: string;
  mock?: boolean;
}

const PALETTES: Record<string, { color: string; glow: string }> = {
  Cosmic: { color: "#B49BFF", glow: "rgba(153, 117, 255, .3)" },
  Aqua: { color: "#72E5D3", glow: "rgba(77, 220, 199, .25)" },
  Solar: { color: "#FFCA7A", glow: "rgba(255, 181, 90, .25)" },
  Rose: { color: "#FF94C2", glow: "rgba(255, 117, 174, .25)" },
};

let nextId = 1;

function Chat() {
  const [params] = useSearchParams();
  const companionName = (params.get("name") || "Buddy").slice(0, 24);
  const personality = (params.get("personality") || "Dreamer").slice(0, 24);
  const userName = (params.get("userName") || "").slice(0, 40);
  const paletteKey = params.get("color") || "Cosmic";
  const palette = PALETTES[paletteKey] ?? PALETTES.Cosmic;

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mockMode, setMockMode] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, sending]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || sending) return;
    setError(null);

    const userMsg: Message = { id: nextId++, role: "user", content: content.slice(0, 2000) };
    const next = [...messages, userMsg];
    setMessages(next);
    setInput("");
    setSending(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next.map(({ role, content: c }) => ({ role, content: c })),
          companion: { name: companionName, personality, userName },
        }),
      });
      const raw: unknown = await res.json().catch(() => ({}));
      const data = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
      if (!res.ok) {
        throw new Error(typeof data.error === "string" ? data.error : `Request failed (${res.status}).`);
      }
      if (typeof data.reply !== "string" || !data.reply.trim()) {
        throw new Error("The companion didn't return a reply. Please try again.");
      }
      const reply = data.reply;
      setMockMode(!!data.mock);
      const assistantMsg: Message = { id: nextId++, role: "assistant", content: reply, mock: !!data.mock };
      if (res.headers.get("x-prezzure-safety") === "stop") {
        setMessages([assistantMsg]);
      } else {
        setMessages((prev) => [...prev, assistantMsg]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSending(false);
      inputRef.current?.focus();
    }
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send(input);
    }
  }

  return (
    <main
      className="chat-app"
      style={{ "--buddy": palette.color, "--buddy-glow": palette.glow } as React.CSSProperties}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&display=swap');
        :root { color-scheme: dark; }
        * { box-sizing: border-box; }
        body { margin: 0; background: #0b0912; }
        .chat-app {
          --bg: #0b0912; --panel: rgba(22, 18, 34, .84); --line: rgba(255,255,255,.1);
          --muted: #a8a0b9; --text: #f8f5ff;
          min-height: 100vh; display: flex; flex-direction: column;
          background:
            radial-gradient(ellipse at 80% 10%, rgba(112,76,180,.16), transparent 40%),
            radial-gradient(ellipse at 10% 95%, rgba(68,48,107,.14), transparent 36%), var(--bg);
          color: var(--text); font-family: 'Manrope', sans-serif;
        }
        .chat-topbar {
          width: min(860px, calc(100% - 32px)); margin: 0 auto; padding: 20px 0;
          display: flex; justify-content: space-between; align-items: center;
          border-bottom: 1px solid rgba(255,255,255,.07);
        }
        .chat-identity { display: flex; align-items: center; gap: 12px; }
        .chat-dot { width: 12px; height: 12px; border-radius: 3px; background: var(--buddy); box-shadow: 0 0 12px var(--buddy-glow); }
        .chat-name { font-weight: 800; font-size: 14px; letter-spacing: .02em; }
        .chat-sub { font: 9px 'DM Mono', monospace; color: var(--muted); text-transform: uppercase; letter-spacing: .12em; margin-top: 3px; }
        .chat-back { color: var(--muted); text-decoration: none; font: 10px 'DM Mono', monospace; letter-spacing: .1em; text-transform: uppercase; }
        .chat-back:hover { color: var(--text); }
        .mock-badge {
          font: 9px 'DM Mono', monospace; letter-spacing: .1em; text-transform: uppercase;
          border: 1px solid rgba(255,202,122,.5); color: #ffca7a; border-radius: 99px; padding: 5px 10px;
        }
        .chat-scroll { flex: 1; width: min(860px, calc(100% - 32px)); margin: 0 auto; padding: 28px 0 12px; overflow-y: auto; display: flex; flex-direction: column; gap: 14px; }
        .empty-state { margin: auto; text-align: center; max-width: 420px; color: var(--muted); }
        .empty-state h2 { color: var(--text); font-size: 24px; letter-spacing: -.02em; margin: 0 0 10px; }
        .empty-state p { font-size: 13px; line-height: 1.8; margin: 0; }
        .msg { display: flex; }
        .msg-user { justify-content: flex-end; }
        .bubble {
          max-width: min(78%, 560px); padding: 13px 16px; border-radius: 14px;
          font-size: 14px; line-height: 1.65; white-space: pre-wrap; word-break: break-word;
        }
        .bubble-user { background: var(--buddy); color: #171122; border-bottom-right-radius: 5px; font-weight: 500; }
        .bubble-buddy { background: rgba(255,255,255,.055); border: 1px solid rgba(255,255,255,.09); border-bottom-left-radius: 5px; }
        .bubble-mock { border-style: dashed; }
        .thinking { display: flex; gap: 6px; padding: 16px 18px; }
        .thinking span { width: 7px; height: 7px; border-radius: 50%; background: var(--muted); animation: blink 1.2s infinite; }
        .thinking span:nth-child(2) { animation-delay: .2s; }
        .thinking span:nth-child(3) { animation-delay: .4s; }
        @keyframes blink { 0%, 100% { opacity: .25; } 50% { opacity: 1; } }
        .error-banner {
          width: min(860px, calc(100% - 32px)); margin: 0 auto 4px; padding: 12px 16px;
          border: 1px solid rgba(255,120,120,.4); background: rgba(120,30,30,.18); color: #ffb4b4;
          border-radius: 12px; font-size: 13px; display: flex; justify-content: space-between; gap: 12px; align-items: center;
        }
        .error-banner button { background: transparent; border: 1px solid rgba(255,120,120,.5); color: #ffb4b4; border-radius: 8px; padding: 7px 12px; cursor: pointer; font-size: 12px; }
        .composer { width: min(860px, calc(100% - 32px)); margin: 0 auto; padding: 12px 0 18px; }
        .composer-row { display: flex; gap: 10px; align-items: flex-end; }
        .composer textarea {
          flex: 1; resize: none; border: 1px solid rgba(255,255,255,.16); background: rgba(255,255,255,.045);
          color: white; border-radius: 12px; padding: 13px 15px; font: inherit; font-size: 14px; line-height: 1.5;
          max-height: 140px; outline: none;
        }
        .composer textarea:focus { border-color: var(--buddy); }
        .send-btn {
          appearance: none; border: 1px solid var(--buddy); background: var(--buddy); color: #171122;
          border-radius: 12px; padding: 13px 18px; font-size: 13px; font-weight: 800; cursor: pointer; flex-shrink: 0;
        }
        .send-btn:disabled { opacity: .45; cursor: not-allowed; }
        .session-note { text-align: center; color: #6f667f; font: 9px 'DM Mono', monospace; letter-spacing: .08em; padding: 0 16px 22px; }
        @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
      `}</style>

      <header className="chat-topbar">
        <div className="chat-identity">
          <span className="chat-dot" aria-hidden="true" />
          <div>
            <div className="chat-name">{companionName}</div>
            <div className="chat-sub">{personality} companion · Phase 1</div>
          </div>
          {mockMode && <span className="mock-badge">Preview mode</span>}
        </div>
        <a className="chat-back" href="/prezzure">← Back</a>
      </header>

      <div className="chat-scroll" role="log" aria-live="polite" aria-label="Conversation">
        {messages.length === 0 && !sending && (
          <div className="empty-state">
            <h2>Hey{userName ? `, ${userName}` : ""}.</h2>
            <p>
              I&apos;m {companionName}, your {personality.toLowerCase()} companion. Ask me anything,
              think out loud, or tell me what you&apos;re dreaming up today.
            </p>
          </div>
        )}
        {messages.map((m) => (
          <div key={m.id} className={`msg ${m.role === "user" ? "msg-user" : ""}`}>
            <div className={`bubble ${m.role === "user" ? "bubble-user" : "bubble-buddy"} ${m.mock ? "bubble-mock" : ""}`}>
              {m.content}
            </div>
          </div>
        ))}
        {sending && (
          <div className="msg">
            <div className="bubble bubble-buddy thinking" aria-label={`${companionName} is thinking`}>
              <span /><span /><span />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {error && (
        <div className="error-banner" role="alert">
          <span>{error}</span>
          <button type="button" onClick={() => setError(null)}>Dismiss</button>
        </div>
      )}

      <div className="composer">
        <div className="composer-row">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder={`Message ${companionName}…`}
            rows={1}
            maxLength={2000}
            aria-label="Message your companion"
            disabled={sending}
          />
          <button
            className="send-btn"
            type="button"
            onClick={() => send(input)}
            disabled={sending || !input.trim()}
          >
            {sending ? "…" : "Send"}
          </button>
        </div>
      </div>

      <div role="note" style={{padding: "16px", textAlign: "center"}}>Prototype only — not a crisis service. In the US, <a href="tel:988">call 988</a> or <a href="sms:988">text 988</a>; for emergencies <a href="tel:911">call 911</a>. Essential support never requires AI.</div>
      <div className="session-note">
        Conversation is session-only in Phase 1 — nothing is saved or remembered between visits yet.
      </div>
    </main>
  );
}

export default function ChatPage() {
  return (
    <Suspense fallback={<main style={{ minHeight: "100vh", background: "#0b0912" }} />}>
      <Chat />
    </Suspense>
  );
}
