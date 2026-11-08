import {useState} from 'react';
import type {CSSProperties} from 'react';
import type {LinksFunction, MetaFunction} from 'react-router';
import prezzureStyles from '../styles/prezzure.css?url';

export const links: LinksFunction = () => [
  {rel: 'stylesheet', href: prezzureStyles},
];

export const meta: MetaFunction = () => [
  {title: 'PREZZURE AI — Companion Preview | Building Dreams'},
  {
    name: 'description',
    content:
      'Meet PREZZURE, the companion technology of Building Dreams. This is an early preview: chat is not live yet, and nothing you enter here is saved or sent anywhere.',
  },
  {property: 'og:type', content: 'website'},
  {property: 'og:site_name', content: 'Building Dreams'},
  {property: 'og:title', content: 'PREZZURE AI — Every big idea starts small.'},
  {
    property: 'og:description',
    content: 'Meet PREZZURE, the companion technology of Building Dreams — a preview of the front door that turns unknown systems into known steps.',
  },
  {property: 'og:url', content: 'https://buildingdreams.life/prezzure'},
  {name: 'twitter:card', content: 'summary_large_image'},
  {name: 'twitter:title', content: 'PREZZURE AI — Every big idea starts small.'},
  {
    name: 'twitter:description',
    content: 'Meet PREZZURE, the companion technology of Building Dreams — a preview of the front door that turns unknown systems into known steps.',
  },
];
const BD_URL = 'https://buildingdreams.life/';
const BD_TEXT = 'Building Dreams — People deserve more than survival.';
const BD_X = 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(BD_TEXT) + '&url=' + encodeURIComponent(BD_URL);
const BD_FB = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(BD_URL);
const BD_WA = 'https://wa.me/?text=' + encodeURIComponent(BD_TEXT + ' ' + BD_URL);
const BD_TG = 'https://t.me/share/url?url=' + encodeURIComponent(BD_URL) + '&text=' + encodeURIComponent(BD_TEXT);
const BD_SUPPORT = 'mailto:Buildingdreams@weriseabove.life?subject=' + encodeURIComponent('Support Building Dreams');

function ShareRow({className}: {className?: string}) {
  const copyLink = () => {
    if (typeof navigator !== 'undefined') {
      if (navigator.share) {
        void navigator.share({title: 'Building Dreams', text: BD_TEXT, url: BD_URL}).catch(() => undefined);
        return;
      }
      if (navigator.clipboard) void navigator.clipboard.writeText(BD_URL).catch(() => undefined);
    }
  };
  return (
    <div className={'pz-share-row' + (className ? ' ' + className : '')} role="group" aria-label="Share Building Dreams">
      <span className="pz-share-label">Share</span>
      <a href={BD_X} target="_blank" rel="noreferrer">X</a>
      <a href={BD_FB} target="_blank" rel="noreferrer">Facebook</a>
      <a href={BD_WA} target="_blank" rel="noreferrer">WhatsApp</a>
      <a href={BD_TG} target="_blank" rel="noreferrer">Telegram</a>
      <button type="button" onClick={copyLink}>Copy link</button>
    </div>
  );
}

type Stage = 'meet' | 'name' | 'style' | 'ready';
type Palette = {name: string; color: string; glow: string};

const palettes: Palette[] = [
  {name: 'Cosmic', color: '#B49BFF', glow: 'rgba(153, 117, 255, .3)'},
  {name: 'Aqua', color: '#72E5D3', glow: 'rgba(77, 220, 199, .25)'},
  {name: 'Solar', color: '#FFCA7A', glow: 'rgba(255, 181, 90, .25)'},
  {name: 'Rose', color: '#FF94C2', glow: 'rgba(255, 117, 174, .25)'},
];

const sprite = [
  '00111100',
  '01111110',
  '11111111',
  '11011011',
  '11111111',
  '01111110',
  '00111100',
  '01000010',
];

function PixelBuddy({stage, color, glow}: {stage: Stage; color: string; glow: string}) {
  if (stage === 'meet') {
    return (
      <div className="pixel-stage pixel-stage-seed" aria-label="One glowing pixel">
        <div
          className="single-pixel"
          style={{background: color, boxShadow: `0 0 34px ${glow}`}}
        />
      </div>
    );
  }

  const pixels = sprite
    .join('')
    .split('')
    .map((value, index) => ({value, index}));

  return (
    <div
      className={`pixel-stage ${stage === 'ready' ? 'pixel-stage-ready' : ''}`}
      aria-label="Your pixel companion"
    >
      <div
        className="sprite"
        style={{gridTemplateColumns: 'repeat(8, 1fr)', gap: stage === 'ready' ? 4 : 3}}
      >
        {pixels.map(({value, index}) => {
          const isEye = [27, 28, 35, 36].includes(index);
          if (value === '0') return <span key={index} className="pixel-empty" />;
          return (
            <span
              key={index}
              className={isEye ? 'pixel pixel-eye' : 'pixel'}
              style={{
                background: isEye ? '#171323' : color,
                boxShadow: isEye ? 'none' : `0 0 12px ${glow}`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

export default function Prezzure() {
  const [stage, setStage] = useState<Stage>('meet');
  const [companionName, setCompanionName] = useState('');
  const [yourName, setYourName] = useState('');
  const [selectedPalette, setSelectedPalette] = useState('Cosmic');
  const [personality, setPersonality] = useState('Dreamer');
  const [showNextNote, setShowNextNote] = useState(false);

  const palette = palettes.find((item) => item.name === selectedPalette) ?? palettes[0];
  const progress = stage === 'meet' ? 25 : stage === 'name' ? 50 : stage === 'style' ? 75 : 100;
  const greeting = companionName.trim() || 'your buddy';

  const stageCopy = {
    meet: {
      kicker: 'A new kind of beginning',
      title: 'Every big idea starts small.',
      description:
        'Meet the little companion who will grow with your imagination. First, a pixel. Then, a world that feels like yours.',
    },
    name: {
      kicker: "First, let's make it yours",
      title: 'What should we call me?',
      description:
        'This is your companion. Give it a name that feels right to you. You can change it any time.',
    },
    style: {
      kicker: 'Choose your first form',
      title: 'A little personality goes a long way.',
      description:
        'Pick a starting color and a vibe. This is just the beginning. Your companion can evolve as you shape it.',
    },
    ready: {
      kicker: 'A little world, all yours',
      title: `Meet ${greeting}.`,
      description:
        'Your companion has a name and its first look. This preview ends here — honestly. Chat opens later, once it can be done safely.',
    },
  } as const;

  const current = stageCopy[stage];

  function goBack() {
    setShowNextNote(false);
    if (stage === 'ready') setStage('style');
    else if (stage === 'style') setStage('name');
    else if (stage === 'name') setStage('meet');
  }

  return (
    <main
      className="prezzure-app"
      style={{'--buddy': palette.color, '--buddy-glow': palette.glow} as CSSProperties}
    >
      <header className="topbar">
        <div className="wordmark" aria-label="PREZZURE AI">
          <div className="mark" aria-hidden="true">
            {Array.from({length: 9}, (_, i) => (
              <span key={i} />
            ))}
          </div>
          <span>
            PREZZURE <span style={{color: palette.color}}>AI</span>
          </span>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: '22px'}}>
          <a
            href="/"
            aria-label="Back to Building Dreams"
            style={{
              color: '#a8a0b9',
              textDecoration: 'none',
              font: "10px 'DM Mono', monospace",
              letterSpacing: '.11em',
              textTransform: 'uppercase',
            }}
          >
            ← Building Dreams
          </a>
          <div className="top-caption">Your AI. Your way.</div>
        </div>
      </header>

      <div style={{position: 'relative', zIndex: 1, width: 'min(1160px, calc(100% - 48px))', margin: '0 auto 6px'}}>
        <span className="preview-pill">
          <span className="live-dot" /> Preview — chat is not live yet
        </span>
      </div>

      <section className="content" aria-live="polite">
        <div className="copy">
          <div className="kicker">{current.kicker}</div>
          <h1>{current.title}</h1>
          <p className="copy-description">{current.description}</p>

          <div className="progress-meta">
            <span>Companion setup</span>
            <span>
              {stage === 'meet' ? '01' : stage === 'name' ? '02' : stage === 'style' ? '03' : '04'} / 04
            </span>
          </div>
          <div
            className="progress-track"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Companion setup progress"
          >
            <div className="progress-fill" style={{width: `${progress}%`}} />
          </div>

          {stage === 'name' && (
            <div>
              <label className="input-label" htmlFor="companion-name">
                My companion&apos;s name
              </label>
              <input
                id="companion-name"
                className="text-input"
                value={companionName}
                onChange={(event) => setCompanionName(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' && companionName.trim()) setStage('style');
                }}
                placeholder="Name your buddy"
                maxLength={24}
                autoFocus
              />
              <label className="input-label" htmlFor="your-name">
                What should I call you? <span style={{color: '#837991'}}>(optional)</span>
              </label>
              <input
                id="your-name"
                className="text-input"
                value={yourName}
                onChange={(event) => setYourName(event.target.value)}
                placeholder="Your name"
                maxLength={40}
              />
              <p className="tiny-note">
                These names stay on this device, in this tab. Nothing is uploaded, saved to an account, or shared — this preview has no accounts and no memory.
              </p>
            </div>
          )}

          {stage === 'style' && (
            <div>
              <div className="options-label">Choose a color</div>
              <div className="palette-row">
                {palettes.map((item) => (
                  <button
                    key={item.name}
                    className="palette-chip"
                    type="button"
                    aria-pressed={selectedPalette === item.name}
                    onClick={() => setSelectedPalette(item.name)}
                  >
                    <span
                      className="swatch"
                      style={{background: item.color, boxShadow: `0 0 10px ${item.glow}`}}
                    />
                    {item.name}
                  </button>
                ))}
              </div>
              <div className="options-label">Choose a starting vibe</div>
              <div className="vibe-row">
                {['Dreamer', 'Creator', 'Explorer'].map((vibe) => (
                  <button
                    key={vibe}
                    type="button"
                    className="vibe"
                    aria-pressed={personality === vibe}
                    onClick={() => setPersonality(vibe)}
                  >
                    {vibe}
                  </button>
                ))}
              </div>
              <p className="tiny-note">
                You can change your companion&apos;s look and personality later. Your choices shape its identity, not the underlying AI model.
              </p>
            </div>
          )}

          <div className="actions">
            {stage === 'meet' && (
              <button className="primary" type="button" onClick={() => setStage('name')}>
                Say hello <span aria-hidden="true">↗</span>
              </button>
            )}
            {stage === 'name' && (
              <>
                <button
                  className="primary"
                  type="button"
                  disabled={!companionName.trim()}
                  onClick={() => setStage('style')}
                  style={{
                    opacity: companionName.trim() ? 1 : 0.45,
                    cursor: companionName.trim() ? 'pointer' : 'not-allowed',
                  }}
                >
                  Next: make it yours <span aria-hidden="true">↗</span>
                </button>
                <button className="quiet" type="button" onClick={goBack}>
                  Back
                </button>
              </>
            )}
            {stage === 'style' && (
              <>
                <button className="primary" type="button" onClick={() => setStage('ready')}>
                  Meet {greeting} <span aria-hidden="true">↗</span>
                </button>
                <button className="quiet" type="button" onClick={goBack}>
                  Back
                </button>
              </>
            )}
            {stage === 'ready' && (
              <>
                <button
                  className="primary"
                  type="button"
                  onClick={() => setShowNextNote(true)}
                  style={{background: 'transparent', color: 'var(--buddy)', boxShadow: 'none'}}
                >
                  What happens next <span aria-hidden="true">↗</span>
                </button>
                <button className="quiet" type="button" onClick={goBack}>
                  Customize again
                </button>
              </>
            )}
          </div>

          {stage === 'ready' && (
            <div className="not-live-panel" role="status">
              <h2>Chat is not live yet — on purpose.</h2>
              <p>
                The companion chat is still being built, and it will not open until crisis support and a human backup path are in place first. There is no working chat behind this preview, and nothing here pretends otherwise. When chat does open, it will be the real thing — with its limits stated plainly.
              </p>
            </div>
          )}

          {showNextNote && (
            <div className="tiny-note" role="status">
              Your companion&apos;s first look is ready — and that is all that happened. No account was created and no personal details were saved. The next implementation steps are real accounts, secure saving, and the safety layer described above.
            </div>
          )}

          <p className="principle-note">
            <strong>What PREZZURE is for:</strong> anything can feel overwhelming when you don&apos;t know it yet. PREZZURE takes the pressure of an unknown system and hands it back as known, movable steps — one step at a time, at your pace.
          </p>
        </div>

        <aside className="buddy-card" aria-label="Companion preview">
          <div className="card-top">
            <div className="live-label">
              <span className="live-dot" /> Preview
            </div>
            <div className="step-number">
              PX / {stage === 'meet' ? '001' : stage === 'name' ? '009' : stage === 'style' ? '025' : '064'}
            </div>
          </div>
          <div className="buddy-display">
            <PixelBuddy stage={stage} color={palette.color} glow={palette.glow} />
            <div className="buddy-name">{stage === 'meet' ? 'A little something begins' : greeting}</div>
            <div className="speech">
              {stage === 'meet' && (
                <>
                  “Hi! I&apos;m your <strong>PREZZURE companion.</strong> I&apos;ll help you explore your ideas and turn them into something real. First things first… what should we call me?”
                </>
              )}
              {stage === 'name' && (
                <>
                  “I&apos;m already taking shape. Give me a name, and we&apos;ll make this feel like <strong>ours.</strong>”
                </>
              )}
              {stage === 'style' && (
                <>
                  “Nice to meet you{yourName.trim() ? `, ${yourName.trim()}` : ''}! Choose a color and a vibe. This little pixel is just the beginning.”
                </>
              )}
              {stage === 'ready' && (
                <>
                  “Hey{yourName.trim() ? `, ${yourName.trim()}` : ''}! I&apos;m <strong>{greeting}</strong>, your {personality.toLowerCase()} companion — still in preview. Chat opens later; for now, I&apos;m a first hello, not a promise I can&apos;t keep yet.”
                </>
              )}
            </div>
          </div>
          <div className="card-bottom">
            <span>Starts at one pixel</span>
            <span>Grows with your choices</span>
          </div>
        </aside>
      </section>

      <div className="help-strip" role="note">
        <strong>Need a person, not a program?</strong> If you are in crisis or thinking about harming yourself, call or text <strong>988</strong> (Suicide &amp; Crisis Lifeline, US) any time, day or night — or call <strong>911</strong> in an emergency. Building Dreams&apos; support never requires using this companion, and a human route to local help arrives with the public resource directory.
      </div>

      <div style={{textAlign: "center", padding: "16px"}}><a href="/prezzure/chat">Try the mock chat prototype</a> · <a href="/original/prezzure">Original companion</a><p>No AI provider is connected. Do not enter personal or sensitive information.</p></div>
      <ShareRow />
      <div className="footer-note">A little companion. A world of possibilities. · Prototype preview</div>
    </main>
  );
}
