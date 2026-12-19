import {useEffect, useRef, useState} from "react";
import type {FormEvent, KeyboardEvent} from "react";
import type {LinksFunction, MetaFunction} from "react-router";
import prezzureStyles from "../styles/prezzure.css?url";

export const links: LinksFunction = () => [{rel: "stylesheet", href: prezzureStyles}];
export const meta: MetaFunction = () => [
  {title: "PREZZURE AI | Building Dreams"},
  {name: "description", content: "A practical companion that turns unfamiliar systems into clear next steps, one step at a time."},
  {name: "robots", content: "noindex"},
];

type Role = "user" | "assistant";
type Message = {id: number; role: Role; content: string};

const HUMAN_HELP = "The companion is briefly unavailable. A person can always help: call or text 988. For immediate danger, call 911. Human contact: Buildingdreams@weriseabove.life.";
// Bare "ice" (ice cream) and bare "visa" (Visa card) are everyday words and
// must not reject a message or wipe the conversation. Only status-specific
// phrasing, or uppercase ICE as an agency reference, is rejected pre-model.
const PROTECTED_STATUS_DATA = /\b(?:immigration|immigrant|undocumented|green card|asylum|citizenship|work permit|DACA|deportation|visa\s+(?:application|status|interview|appointment|renewal|extension|overstay|expired)|ICE\s+(?:agents?|officers?|raid|detention|checkpoint))\b/i;
const PROTECTED_AGENCY = /\bICE\b/;
function hasProtectedStatusData(text: string): boolean {
  return PROTECTED_STATUS_DATA.test(text) || PROTECTED_AGENCY.test(text);
}

export default function PrezzureAI() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({behavior: "smooth", block: "end"});
  }, [messages, sending]);

  async function send(event?: FormEvent) {
    event?.preventDefault();
    const content = input.trim();
    if (!content || sending) return;
    if (hasProtectedStatusData(content)) {
      setInput("");
      setMessages([]);
      setError("Please do not share immigration, visa, or documentation details here. Send a general question without those details, or contact Buildingdreams@weriseabove.life for human support.");
      return;
    }
    const userMessage: Message = {id: nextId.current++, role: "user", content: content.slice(0, 2000)};
    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setInput("");
    setError("");
    setSending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({messages: nextMessages.map(({role, content: text}) => ({role, content: text}))}),
        // Render free tier can take about a minute to wake; without a bound
        // the composer would sit on "Sending…" indefinitely.
        signal: AbortSignal.timeout(75_000),
      });
      const result: unknown = await response.json().catch(() => ({}));
      const data = result && typeof result === "object" ? result as Record<string, unknown> : {};
      if (response.headers.get("x-prezzure-protected-data") === "rejected") setMessages([]);
      if (!response.ok) throw new Error(typeof data.error === "string" ? data.error : HUMAN_HELP);
      if (typeof data.reply !== "string" || !data.reply.trim()) throw new Error(HUMAN_HELP);
      const reply: Message = {id: nextId.current++, role: "assistant", content: data.reply.trim()};
      setMessages(response.headers.get("x-prezzure-safety") === "stop" ? [reply] : (current) => [...current, reply]);
    } catch (cause) {
      setError(cause instanceof Error && cause.name === "TimeoutError"
        ? "The companion is taking too long to wake up. Please try once more, or reach a person: call or text 988, call 911 for immediate danger, or email Buildingdreams@weriseabove.life."
        : cause instanceof Error ? cause.message : HUMAN_HELP);
    } finally {
      setSending(false);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void send();
    }
  }

  return (
    <main className="prezzure-app prezzure-chat-app">
      <header className="topbar">
        <a className="wordmark" href="/" aria-label="Building Dreams home">
          <img className="mark-badge" src="/building-dreams-logo-header.webp" alt="" aria-hidden="true" />
          <span>PREZZURE AI</span>
        </a>
        <a className="top-caption" href="/">BUILDING DREAMS ↗</a>
      </header>

      <section className="prezzure-chat-shell" aria-label="PREZZURE AI companion">
        <div className="prezzure-chat-intro">
          <p className="kicker">ONE STEP AT A TIME</p>
          <h1>Let's make the next step <em>clear.</em></h1>
          <p className="copy-description">Tell PREZZURE what feels unfamiliar or overwhelming. We'll break it into manageable steps, at your pace.</p>
          <p className="prezzure-limits">PREZZURE is an AI companion, not medical, legal, or crisis care. Do not share sensitive personal information. Building Dreams does not create participant records from this conversation.</p>
        </div>

        <section className="prezzure-conversation" aria-label="Conversation">
          <div className="prezzure-message-list" role="log" aria-live="polite">
            {messages.length === 0 && (
              <div className="prezzure-empty-state">
                <strong>Where would you like to start?</strong>
                <p>You can ask about a process, organize a goal, or work through one practical question.</p>
              </div>
            )}
            {messages.map((message) => (
              <div key={message.id} className={`prezzure-message prezzure-message-${message.role}`}>
                <p>{message.content}</p>
              </div>
            ))}
            {sending && <p className="prezzure-thinking" role="status">Working through the next step…</p>}
            <div ref={bottomRef} />
          </div>
          {error && <p className="prezzure-error" role="alert">{error}</p>}
          <form className="prezzure-composer" onSubmit={send}>
            <label className="sr-only" htmlFor="prezzure-message">Your message</label>
            <textarea
              id="prezzure-message"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="What would you like help understanding?"
              maxLength={2000}
              rows={2}
              disabled={sending}
            />
            <button type="submit" disabled={sending || !input.trim()}>{sending ? "Sending…" : "Send"}</button>
          </form>
        </section>
      </section>

      <aside className="prezzure-human-help" aria-label="Human support">
        <strong>People are always an option.</strong>
        <span>Immediate danger: <a href="tel:911">Call 911</a>.</span>
        <span>Mental-health crisis: <a href="tel:988">Call 988</a> or <a href="sms:988">Text 988</a>.</span>
        <span>Building Dreams: <a href="mailto:Buildingdreams@weriseabove.life">Buildingdreams@weriseabove.life</a>.</span>
      </aside>
    </main>
  );
}
