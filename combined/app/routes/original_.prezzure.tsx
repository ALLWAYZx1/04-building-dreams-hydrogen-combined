import originalStyles from "../styles/original.css?url";
export const links = () => [{rel: "stylesheet", href: originalStyles}];


import { useState } from "react";

type Stage = "meet" | "name" | "style" | "ready";
type Palette = { name: string; color: string; glow: string };

const palettes: Palette[] = [
  { name: "Cosmic", color: "#B49BFF", glow: "rgba(153, 117, 255, .3)" },
  { name: "Aqua", color: "#72E5D3", glow: "rgba(77, 220, 199, .25)" },
  { name: "Solar", color: "#FFCA7A", glow: "rgba(255, 181, 90, .25)" },
  { name: "Rose", color: "#FF94C2", glow: "rgba(255, 117, 174, .25)" },
];

const sprite = [
  "00111100",
  "01111110",
  "11111111",
  "11011011",
  "11111111",
  "01111110",
  "00111100",
  "01000010",
];

function PixelBuddy({ stage, color, glow }: { stage: Stage; color: string; glow: string }) {
  if (stage === "meet") {
    return (
      <div className="pixel-stage pixel-stage-seed" aria-label="One glowing pixel">
        <div className="single-pixel" style={{ background: color, boxShadow: `0 0 34px ${glow}` }} />
      </div>
    );
  }

  const pixels = sprite.join("").split("").map((value, index) => ({ value, index }));

  return (
    <div className={`pixel-stage ${stage === "ready" ? "pixel-stage-ready" : ""}`} aria-label="Your pixel companion">
      <div className="sprite" style={{ gridTemplateColumns: "repeat(8, 1fr)", gap: stage === "ready" ? 4 : 3 }}>
        {pixels.map(({ value, index }) => {
          const isEye = [27, 28, 35, 36].includes(index);
          if (value === "0") return <span key={index} className="pixel-empty" />;
          return (
            <span
              key={index}
              className={isEye ? "pixel pixel-eye" : "pixel"}
              style={{ background: isEye ? "#171323" : color, boxShadow: isEye ? "none" : `0 0 12px ${glow}` }}
            />
          );
        })}
      </div>
    </div>
  );
}

export default function Page() {
  const [stage, setStage] = useState<Stage>("meet");
  const [companionName, setCompanionName] = useState("");
  const [yourName, setYourName] = useState("");
  const [selectedPalette, setSelectedPalette] = useState("Cosmic");
  const [personality, setPersonality] = useState("Dreamer");
  const [showAccountNote, setShowAccountNote] = useState(false);

  const palette = palettes.find((item) => item.name === selectedPalette) ?? palettes[0];
  const progress = stage === "meet" ? 25 : stage === "name" ? 50 : stage === "style" ? 75 : 100;
  const greeting = companionName.trim() || "your buddy";
  const chatHref =
    `/prezzure/chat?name=${encodeURIComponent(companionName.trim() || "Buddy")}` +
    `&personality=${encodeURIComponent(personality)}` +
    `&userName=${encodeURIComponent(yourName.trim())}` +
    `&color=${encodeURIComponent(selectedPalette)}`;

  const stageCopy = {
    meet: {
      kicker: "A new kind of beginning",
      title: "Every big idea starts small.",
      description: "Meet the little companion who will grow with your imagination. First, a pixel. Then, a world that feels like yours.",
    },
    name: {
      kicker: "First, let's make it yours",
      title: "What should we call me?",
      description: "This is your companion. Give it a name that feels right to you. You can change it any time.",
    },
    style: {
      kicker: "Choose your first form",
      title: "A little personality goes a long way.",
      description: "Pick a starting color and a vibe. This is just the beginning. Your companion can evolve as you shape it.",
    },
    ready: {
      kicker: "A little world, all yours",
      title: `Meet ${greeting}.`,
      description: "Your companion has a name and its first look. The next step is making it part of your everyday creative world.",
    },
  } as const;

  const current = stageCopy[stage];

  function goBack() {
    setShowAccountNote(false);
    if (stage === "ready") setStage("style");
    else if (stage === "style") setStage("name");
    else if (stage === "name") setStage("meet");
  }

  function continueFromReady() {
    setShowAccountNote(true);
  }

  return (
    <main className="prezzure-app" style={{ "--buddy": palette.color, "--buddy-glow": palette.glow } as React.CSSProperties}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&display=swap');
        :root { color-scheme: dark; }
        * { box-sizing: border-box; }
        body { margin: 0; background: #0b0912; }
        button, input { font: inherit; }
        button { -webkit-tap-highlight-color: transparent; }
        .prezzure-app {
          --bg: #0b0912; --panel: rgba(22, 18, 34, .84); --line: rgba(255,255,255,.1);
          --muted: #a8a0b9; --text: #f8f5ff; --buddy: #B49BFF; --buddy-glow: rgba(153,117,255,.3);
          min-height: 100vh; overflow: hidden; background:
            radial-gradient(ellipse at 80% 18%, rgba(112,76,180,.18), transparent 38%),
            radial-gradient(ellipse at 10% 90%, rgba(68,48,107,.16), transparent 36%), var(--bg);
          color: var(--text); font-family: 'Manrope', sans-serif; position: relative;
        }
        .prezzure-app::before {
          content: ''; position: absolute; inset: 0; pointer-events: none; opacity: .17;
          background-image: radial-gradient(rgba(255,255,255,.34) .7px, transparent .7px);
          background-size: 28px 28px; mask-image: linear-gradient(to bottom, black, transparent 82%);
        }
        .topbar { width: min(1160px, calc(100% - 48px)); margin: 0 auto; padding: 26px 0; display: flex; justify-content: space-between; align-items: center; position: relative; z-index: 1; }
        .wordmark { display: flex; align-items: center; gap: 12px; letter-spacing: .16em; font-size: 13px; font-weight: 800; }
        .mark { width: 27px; height: 27px; display: grid; grid-template-columns: repeat(3,1fr); grid-template-rows: repeat(3,1fr); gap: 3px; transform: rotate(-8deg); }
        .mark span { background: var(--buddy); border-radius: 1px; }
        .mark span:nth-child(2), .mark span:nth-child(4), .mark span:nth-child(6), .mark span:nth-child(8) { opacity: .45; }
        .top-caption { font: 10px 'DM Mono', monospace; letter-spacing: .15em; color: var(--muted); text-transform: uppercase; }
        .content { position: relative; z-index: 1; width: min(1160px, calc(100% - 48px)); margin: 0 auto; min-height: calc(100vh - 84px); display: grid; grid-template-columns: 1fr 1fr; gap: clamp(36px, 7vw, 100px); align-items: center; padding: 30px 0 82px; }
        .copy { max-width: 510px; }
        .kicker { font: 10px 'DM Mono', monospace; color: var(--buddy); letter-spacing: .17em; text-transform: uppercase; display: flex; gap: 10px; align-items: center; margin-bottom: 24px; }
        .kicker::before { content: ''; width: 24px; height: 1px; background: var(--buddy); }
        h1 { font-size: clamp(40px, 5.4vw, 68px); line-height: 1.04; letter-spacing: -.065em; margin: 0; font-weight: 700; max-width: 650px; }
        .copy-description { color: #b7afc9; font-size: 15px; line-height: 1.85; margin: 23px 0 30px; max-width: 440px; }
        .progress-meta { display: flex; justify-content: space-between; gap: 12px; font: 10px 'DM Mono', monospace; text-transform: uppercase; letter-spacing: .1em; color: var(--muted); margin-bottom: 9px; }
        .progress-track { height: 3px; background: rgba(255,255,255,.1); border-radius: 99px; overflow: hidden; width: min(100%, 340px); }
        .progress-fill { height: 100%; background: var(--buddy); transition: width .4s ease; box-shadow: 0 0 14px var(--buddy-glow); }
        .actions { display: flex; gap: 12px; align-items: center; flex-wrap: wrap; margin-top: 28px; }
        .primary { appearance: none; border: 1px solid var(--buddy); background: var(--buddy); color: #171122; border-radius: 11px; padding: 14px 20px; font-size: 12px; font-weight: 800; cursor: pointer; transition: transform .2s ease, filter .2s ease; box-shadow: 0 8px 32px var(--buddy-glow); }
        .primary:hover { transform: translateY(-2px); filter: brightness(1.08); }
        .primary:focus-visible, .quiet:focus-visible, input:focus-visible, .palette-chip:focus-visible, .vibe:focus-visible { outline: 2px solid white; outline-offset: 3px; }
        .quiet { border: 1px solid transparent; color: #d0c9dd; background: transparent; padding: 12px 14px; border-radius: 10px; cursor: pointer; font-size: 12px; }
        .buddy-card { position: relative; min-height: 540px; border: 1px solid var(--line); border-radius: 25px; background: linear-gradient(145deg, rgba(26,21,39,.92), rgba(15,12,23,.85)); display: flex; flex-direction: column; justify-content: space-between; overflow: hidden; box-shadow: 0 35px 100px rgba(0,0,0,.25); }
        .buddy-card::before { content: ''; position: absolute; width: 320px; height: 320px; background: var(--buddy-glow); filter: blur(90px); border-radius: 50%; top: 70px; left: calc(50% - 160px); pointer-events: none; }
        .card-top, .card-bottom { position: relative; z-index: 1; padding: 23px 25px; display: flex; justify-content: space-between; align-items: center; gap: 14px; }
        .live-label { color: #d1c9e0; display: flex; gap: 9px; align-items: center; text-transform: uppercase; font: 9px 'DM Mono', monospace; letter-spacing: .13em; }
        .live-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--buddy); box-shadow: 0 0 10px var(--buddy-glow); }
        .step-number { font: 10px 'DM Mono', monospace; color: #807790; }
        .buddy-display { position: relative; z-index: 1; min-height: 285px; display: flex; flex-direction: column; justify-content: center; align-items: center; padding: 10px 20px 24px; }
        .pixel-stage { display: grid; place-items: center; width: 210px; height: 210px; }
        .pixel-stage-seed { width: 190px; height: 190px; }
        .single-pixel { width: 13px; height: 13px; border-radius: 1px; animation: pulse-pixel 2.8s ease-in-out infinite; }
        .sprite { display: grid; width: 144px; height: 144px; image-rendering: pixelated; animation: buddy-float 4s ease-in-out infinite; }
        .pixel { border-radius: 1px; min-width: 0; min-height: 0; }
        .pixel-eye { transform: scale(.86); }
        .pixel-empty { background: transparent; }
        .pixel-stage-ready .sprite { width: 170px; height: 170px; }
        .buddy-name { text-align: center; margin-top: 8px; font-size: 12px; color: #d8d0e7; letter-spacing: .04em; }
        .speech { max-width: 290px; text-align: center; color: #c4bbd5; border: 1px solid rgba(255,255,255,.12); background: rgba(9,7,15,.48); padding: 14px 17px; border-radius: 13px; font-size: 11px; line-height: 1.7; margin-top: 18px; }
        .speech strong { color: white; font-weight: 600; }
        .card-bottom { border-top: 1px solid rgba(255,255,255,.07); color: #847a96; font: 9px 'DM Mono', monospace; text-transform: uppercase; letter-spacing: .13em; }
        .input-label { display: block; color: #e6e0f0; font-size: 11px; margin: 23px 0 8px; }
        .text-input { width: min(100%, 390px); border: 1px solid rgba(255,255,255,.16); background: rgba(255,255,255,.04); color: white; border-radius: 10px; padding: 14px 15px; outline: none; }
        .text-input:focus { border-color: var(--buddy); }
        .options-label { font: 10px 'DM Mono', monospace; color: #aaa0bd; text-transform: uppercase; letter-spacing: .13em; margin: 26px 0 12px; }
        .palette-row, .vibe-row { display: flex; flex-wrap: wrap; gap: 10px; }
        .palette-chip { display: flex; align-items: center; gap: 8px; border: 1px solid rgba(255,255,255,.12); background: rgba(255,255,255,.035); color: #dcd5e8; border-radius: 9px; padding: 9px 11px; cursor: pointer; font-size: 10px; }
        .palette-chip[aria-pressed="true"], .vibe[aria-pressed="true"] { border-color: var(--buddy); background: rgba(255,255,255,.075); }
        .swatch { height: 10px; width: 10px; border-radius: 3px; display: inline-block; }
        .vibe { cursor: pointer; border: 1px solid rgba(255,255,255,.12); background: rgba(255,255,255,.035); color: #cfc7dc; padding: 10px 13px; border-radius: 9px; font-size: 11px; }
        .tiny-note { color: #837991; font-size: 10px; line-height: 1.65; margin-top: 17px; max-width: 390px; }
        .footer-note { position: absolute; bottom: 24px; left: 50%; transform: translateX(-50%); width: max-content; max-width: calc(100% - 32px); color: #6f667f; text-align: center; font: 9px 'DM Mono', monospace; letter-spacing: .07em; }
        @keyframes pulse-pixel { 0%,100% { transform: scale(1); opacity: .9; } 50% { transform: scale(1.14); opacity: 1; } }
        @keyframes buddy-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-7px); } }
        @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; } }
        @media (max-width: 850px) {
          .content { grid-template-columns: 1fr; gap: 28px; padding: 28px 0 70px; }
          .copy { max-width: none; }
          .buddy-card { min-height: 460px; }
          .buddy-display { min-height: 260px; }
          h1 { font-size: clamp(39px, 10vw, 58px); }
          .topbar { width: min(100% - 32px, 600px); }
          .content { width: min(100% - 32px, 600px); }
          .footer-note { position: relative; bottom: auto; left: auto; transform: none; margin: 0 auto; padding: 0 16px 20px; }
        }
        @media (max-width: 420px) {
          .top-caption { max-width: 118px; text-align: right; line-height: 1.6; }
          .wordmark { font-size: 11px; }
          .buddy-card { border-radius: 18px; min-height: 430px; }
          .card-top, .card-bottom { padding: 18px; }
          .pixel-stage { transform: scale(.9); }
        }
      `}</style>

      <header className="topbar">
        <div className="wordmark" aria-label="PREZZURE AI">
          <div className="mark" aria-hidden="true">{Array.from({ length: 9 }, (_, i) => <span key={i} />)}</div>
          <span>PREZZURE <span style={{ color: palette.color }}>AI</span></span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "22px" }}>
          <a
            href="/"
            aria-label="Back to Building Dreams"
            style={{ color: "#a8a0b9", textDecoration: "none", font: "10px 'DM Mono', monospace", letterSpacing: ".11em", textTransform: "uppercase" }}
          >
            ← Building Dreams
          </a>
          <div className="top-caption">Your AI. Your way.</div>
        </div>
      </header>

      <section className="content" aria-live="polite">
        <div className="copy">
          <div className="kicker">{current.kicker}</div>
          <h1>{current.title}</h1>
          <p className="copy-description">{current.description}</p>

          <div className="progress-meta">
            <span>Companion setup</span>
            <span>{stage === "meet" ? "01" : stage === "name" ? "02" : stage === "style" ? "03" : "04"} / 04</span>
          </div>
          <div className="progress-track" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} aria-label="Companion setup progress">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>

          {stage === "name" && (
            <div>
              <label className="input-label" htmlFor="companion-name">My companion's name</label>
              <input
                id="companion-name"
                className="text-input"
                value={companionName}
                onChange={(event) => setCompanionName(event.target.value)}
                onKeyDown={(event) => { if (event.key === "Enter" && companionName.trim()) setStage("style"); }}
                placeholder="Name your buddy"
                maxLength={24}
                autoFocus
              />
              <label className="input-label" htmlFor="your-name">What should I call you? <span style={{ color: "#837991" }}>(optional)</span></label>
              <input
                id="your-name"
                className="text-input"
                value={yourName}
                onChange={(event) => setYourName(event.target.value)}
                placeholder="Your name"
                maxLength={40}
              />
            </div>
          )}

          {stage === "style" && (
            <div>
              <div className="options-label">Choose a color</div>
              <div className="palette-row">
                {palettes.map((item) => (
                  <button key={item.name} className="palette-chip" type="button" aria-pressed={selectedPalette === item.name} onClick={() => setSelectedPalette(item.name)}>
                    <span className="swatch" style={{ background: item.color, boxShadow: `0 0 10px ${item.glow}` }} />
                    {item.name}
                  </button>
                ))}
              </div>
              <div className="options-label">Choose a starting vibe</div>
              <div className="vibe-row">
                {["Dreamer", "Creator", "Explorer"].map((vibe) => (
                  <button key={vibe} type="button" className="vibe" aria-pressed={personality === vibe} onClick={() => setPersonality(vibe)}>{vibe}</button>
                ))}
              </div>
              <p className="tiny-note">You can change your companion's look and personality later. Your choices shape its identity, not the underlying AI model.</p>
            </div>
          )}

          <div className="actions">
            {stage === "meet" && <button className="primary" type="button" onClick={() => setStage("name")}>Say hello <span aria-hidden="true">↗</span></button>}
            {stage === "name" && (
              <>
                <button className="primary" type="button" disabled={!companionName.trim()} onClick={() => setStage("style")} style={{ opacity: companionName.trim() ? 1 : .45, cursor: companionName.trim() ? "pointer" : "not-allowed" }}>Next: make it yours <span aria-hidden="true">↗</span></button>
                <button className="quiet" type="button" onClick={goBack}>Back</button>
              </>
            )}
            {stage === "style" && (
              <>
                <button className="primary" type="button" onClick={() => setStage("ready")}>Meet {greeting} <span aria-hidden="true">↗</span></button>
                <button className="quiet" type="button" onClick={goBack}>Back</button>
              </>
            )}
            {stage === "ready" && (
              <>
                <a className="primary" href={chatHref} style={{ textDecoration: "none", display: "inline-block" }}>Start chatting <span aria-hidden="true">↗</span></a>
                <button className="primary" type="button" onClick={continueFromReady} style={{ background: "transparent", color: "var(--buddy)", boxShadow: "none" }}>Continue to sign up <span aria-hidden="true">↗</span></button>
                <button className="quiet" type="button" onClick={goBack}>Customize again</button>
              </>
            )}
          </div>

          {showAccountNote && (
            <div className="tiny-note" role="status">
              Your companion's first look is ready. The next implementation step is connecting real account creation and saving this profile securely. This prototype hasn't created an account or saved personal details.
            </div>
          )}
        </div>

        <aside className="buddy-card" aria-label="Live companion preview">
          <div className="card-top">
            <div className="live-label"><span className="live-dot" /> Live preview</div>
            <div className="step-number">PX / {stage === "meet" ? "001" : stage === "name" ? "009" : stage === "style" ? "025" : "064"}</div>
          </div>
          <div className="buddy-display">
            <PixelBuddy stage={stage} color={palette.color} glow={palette.glow} />
            <div className="buddy-name">{stage === "meet" ? "A little something begins" : greeting}</div>
            <div className="speech">
              {stage === "meet" && <>“Hi! I'm your <strong>PREZZURE companion.</strong> I'll help you explore your ideas and turn them into something real. First things first… what should we call me?”</>}
              {stage === "name" && <>“I'm already taking shape. Give me a name, and we'll make this feel like <strong>ours.</strong>”</>}
              {stage === "style" && <>“Nice to meet you{yourName.trim() ? `, ${yourName.trim()}` : ""}! Choose a color and a vibe. This little pixel is just the beginning.”</>}
              {stage === "ready" && <>“Hey{yourName.trim() ? `, ${yourName.trim()}` : ""}! I'm <strong>{greeting}</strong>, your {personality.toLowerCase()} companion. What are we dreaming up today?”</>}
            </div>
          </div>
          <div className="card-bottom">
            <span>Starts at one pixel</span>
            <span>Grows with your choices</span>
          </div>
        </aside>
      </section>
      <div className="footer-note">A little companion. A world of possibilities. · Prototype preview</div>
    </main>
  );
}
