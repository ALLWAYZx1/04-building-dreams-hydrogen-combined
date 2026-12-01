import type {LinksFunction, MetaFunction} from 'react-router';
import buildingDreamsStyles from '../styles/building-dreams.css?url';

export const links: LinksFunction = () => [
  {rel: 'stylesheet', href: buildingDreamsStyles},
];

export const meta: MetaFunction = () => [
  {title: 'Building Dreams | Structure, Dignity, Opportunity'},
  {
    name: 'description',
    content:
      'Building Dreams is a developing community program bringing essential support together with guidance, connection, and room to imagine a different future.',
  },
  {property: 'og:type', content: 'website'},
  {property: 'og:site_name', content: 'Building Dreams'},
  {property: 'og:title', content: 'Building Dreams — People deserve more than survival.'},
  {
    property: 'og:description',
    content:
      'Building Dreams helps people meet essential needs, rediscover what is possible, and take practical steps toward a future they choose.',
  },
  {property: 'og:url', content: 'https://buildingdreams.life/'},
  {name: 'twitter:card', content: 'summary_large_image'},
  {name: 'twitter:title', content: 'Building Dreams — People deserve more than survival.'},
  {
    name: 'twitter:description',
    content:
      'Building Dreams helps people meet essential needs, rediscover what is possible, and take practical steps toward a future they choose.',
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
  const copyLink = async () => {
    if (typeof navigator === 'undefined') return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(BD_URL);
        return;
      }
      const field = document.createElement('textarea');
      field.value = BD_URL;
      field.setAttribute('readonly', '');
      field.style.position = 'absolute';
      field.style.left = '-9999px';
      document.body.appendChild(field);
      field.select();
      document.execCommand('copy');
      field.remove();
    } catch {
      // The other share destinations remain available if clipboard access is blocked.
    }
  };
  return (
    <div className={'bd-share-row' + (className ? ' ' + className : '')} role="group" aria-label="Share Building Dreams">
      <span className="bd-share-label">Share</span>
      <a href={BD_X} target="_blank" rel="noreferrer">X</a>
      <a href={BD_FB} target="_blank" rel="noreferrer">Facebook</a>
      <a href={BD_WA} target="_blank" rel="noreferrer">WhatsApp</a>
      <a href={BD_TG} target="_blank" rel="noreferrer">Telegram</a>
      <button type="button" onClick={copyLink}>Copy link</button>
    </div>
  );
}

const pillars = [
  {
    number: '01',
    title: 'Restore',
    tag: 'Start with dignity',
    body: 'Access to hygiene, showers, laundry, and clean clothing helps people feel comfortable, cared for, and ready for what comes next.',
  },
  {
    number: '02',
    title: 'Fuel',
    tag: "Meet today's needs",
    body: 'Healthy meals, hydration, and thoughtful food partnerships create a steadier foundation for the next step.',
  },
  {
    number: '03',
    title: 'Build',
    tag: 'Turn possibility into a plan',
    body: 'Participants can explore goals, life skills, financial basics, employment preparation, mentorship, and practical next steps.',
  },
  {
    number: '04',
    title: 'Connect',
    tag: 'Make the circle wider',
    body: 'Local rescue missions, healthcare teams, educators, employers, community groups, and businesses can help open real doors.',
  },
  {
    number: '05',
    title: 'Grow',
    tag: 'Recognize every step',
    body: 'Progress is personal. We make room for milestones, renewed confidence, community participation, and a path that can keep evolving.',
  },
];

const journey = [
  ['Be welcomed', 'Start with respect, without having to prove anything.'],
  ['Find a possibility', 'Explore strengths, interests, and what a better future could look like.'],
  ['Choose a next step', 'Turn one idea into a practical, manageable action.'],
  ['Build with support', 'Connect with people and resources that can help keep momentum.'],
  ['Recognize progress', 'Celebrate milestones and adjust the plan as life changes.'],
];

export default function Index() {
  return (
    <main className="bd-site">
      <header className="bd-header">
        <a className="bd-brand" href="/" aria-label="Building Dreams home">
          <span className="bd-brand-mark" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span>
            <strong>BUILDING DREAMS</strong>
            <small>STRUCTURE · DIGNITY · OPPORTUNITY</small>
          </span>
        </a>
        <nav className="bd-nav" aria-label="Main navigation">
          <a href="#why">Why we exist</a>
          <a href="#program">The program</a>
          <a href="#pilot">The pilot</a>
          <a className="bd-nav-cta" href="/prezzure-ai">
            Meet PREZZURE <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <section className="bd-hero" aria-labelledby="bd-hero-title">
        <figure className="bd-hero-media" aria-label="Golden City, a futuristic city built from light and possibility">
          <svg
            className="bd-golden-city-art"
            viewBox="0 0 1600 900"
            role="img"
            aria-labelledby="golden-city-title golden-city-description"
            xmlns="http://www.w3.org/2000/svg"
            focusable="false"
          >
            <title id="golden-city-title">Building Dreams Golden City</title>
            <desc id="golden-city-description">A luminous golden city rises from a deep violet horizon, with orbital paths and a central beacon.</desc>
            <defs>
              <linearGradient id="city-void" x1="0" y1="0" x2="1600" y2="900" gradientUnits="userSpaceOnUse">
                <stop stopColor="#090912" /><stop offset=".52" stopColor="#111022" /><stop offset="1" stopColor="#080810" />
              </linearGradient>
              <radialGradient id="city-halo" cx="0" cy="0" r="1" gradientTransform="matrix(0 480 -760 0 800 420)" gradientUnits="userSpaceOnUse">
                <stop stopColor="#E9B74C" stopOpacity=".42" /><stop offset=".42" stopColor="#8B5CFF" stopOpacity=".2" /><stop offset="1" stopColor="#8B5CFF" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="city-gold" x1="800" y1="190" x2="800" y2="790" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FFF0B0" /><stop offset=".35" stopColor="#E9B74C" /><stop offset="1" stopColor="#8A5A22" />
              </linearGradient>
              <linearGradient id="city-glass" x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="#E9B74C" stopOpacity=".34" /><stop offset="1" stopColor="#8B5CFF" stopOpacity=".1" />
              </linearGradient>
              <filter id="city-soft-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="22" /></filter>
              <filter id="city-beacon-glow" x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur stdDeviation="9" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
              <pattern id="city-grid" width="64" height="64" patternUnits="userSpaceOnUse">
                <path d="M64 0H0V64" fill="none" stroke="#E9B74C" strokeOpacity=".13" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="1600" height="900" fill="url(#city-void)" />
            <rect width="1600" height="900" fill="url(#city-grid)" opacity=".48" />
            <rect width="1600" height="900" fill="url(#city-halo)" />
            <circle cx="800" cy="410" r="250" fill="#E9B74C" fillOpacity=".18" filter="url(#city-soft-glow)" />
            <g fill="none" stroke="#E9B74C" strokeOpacity=".36">
              <ellipse cx="800" cy="440" rx="680" ry="235" transform="rotate(-12 800 440)" />
              <ellipse cx="800" cy="440" rx="570" ry="320" transform="rotate(18 800 440)" stroke="#8B5CFF" strokeOpacity=".45" />
              <path d="M110 690C360 470 1240 470 1490 690" strokeOpacity=".25" />
            </g>
            <g fill="#E9B74C">
              <circle cx="270" cy="360" r="3" /><circle cx="1320" cy="310" r="4" /><circle cx="1150" cy="210" r="2" /><circle cx="460" cy="250" r="2" /><circle cx="1420" cy="550" r="2" /><circle cx="180" cy="555" r="2" />
            </g>
            <path d="M0 690L92 690V575H160V650H214V520H290V650H344V590H402V700H0Z" fill="#171326" stroke="#E9B74C" strokeOpacity=".28" />
            <path d="M1190 700V590H1248V520H1324V642H1384V555H1450V650H1515V590H1600V700Z" fill="#171326" stroke="#E9B74C" strokeOpacity=".28" />
            <g fill="url(#city-glass)" stroke="#DDAF54" strokeOpacity=".68" strokeWidth="2">
              <path d="M180 700V520L240 470L300 520V700Z" /><path d="M320 700V570L370 525L420 570V700Z" /><path d="M470 700V430L530 390L590 430V700Z" />
              <path d="M1030 700V450L1090 405L1150 450V700Z" /><path d="M1190 700V555L1245 510L1300 555V700Z" /><path d="M1350 700V480L1410 435L1470 480V700Z" />
            </g>
            <g stroke="#E9B74C" strokeOpacity=".7" strokeWidth="3">
              <path d="M240 470V410M530 390V325M1090 405V345M1410 435V370" />
              <path d="M210 555H270M210 600H270M500 480H560M500 535H560M1060 510H1120M1060 565H1120M1380 535H1440M1380 590H1440" />
            </g>
            <g fill="#F5D67A">
              <path d="M226 540h8v18h-8zM250 540h8v18h-8zM226 585h8v18h-8zM250 585h8v18h-8z" />
              <path d="M516 465h8v22h-8zM540 465h8v22h-8zM516 520h8v22h-8zM540 520h8v22h-8z" />
              <path d="M1076 495h8v22h-8zM1100 495h8v22h-8zM1076 550h8v22h-8zM1100 550h8v22h-8z" />
              <path d="M1396 520h8v20h-8zM1420 520h8v20h-8zM1396 575h8v20h-8zM1420 575h8v20h-8z" />
            </g>
            <path d="M690 700V385L735 330V265L800 170L865 265V330L910 385V700Z" fill="#171326" stroke="url(#city-gold)" strokeWidth="4" />
            <path d="M735 385H865M720 450H880M710 525H890M700 610H900" stroke="#E9B74C" strokeOpacity=".7" strokeWidth="3" />
            <path d="M800 170V90M785 220H815M765 285H835" stroke="#FFF0B0" strokeWidth="4" strokeLinecap="round" filter="url(#city-beacon-glow)" />
            <circle cx="800" cy="170" r="12" fill="#FFF0B0" filter="url(#city-beacon-glow)" />
            <path d="M0 700C300 660 520 680 800 700C1080 680 1300 660 1600 700V900H0Z" fill="#090912" />
            <path d="M0 720C350 680 520 710 800 730C1080 710 1250 680 1600 720" fill="none" stroke="#E9B74C" strokeOpacity=".8" strokeWidth="3" />
            <path d="M800 730L610 900M800 730L990 900" stroke="#8B5CFF" strokeOpacity=".5" strokeWidth="2" />
            <g fill="#E9B74C" fontFamily="monospace" fontSize="16" letterSpacing="5" opacity=".75">
              <text x="74" y="82">BUILDING DREAMS / GOLDEN CITY</text><text x="1240" y="82">FUTURE IN PROGRESS</text>
            </g>
          </svg>
          <figcaption>REPROGRAMMING NEW WORLD.</figcaption>
        </figure>
        <div className="bd-hero-copy">
          <p className="bd-eyebrow">
            <span className="bd-eyebrow-line" /> A community program built on possibility
          </p>
          <h1 id="bd-hero-title">
            People deserve more than <em>survival.</em>
          </h1>
          <p className="bd-hero-lede">
            Building Dreams helps people meet essential needs, rediscover what is possible, and take practical steps toward a future they choose.
          </p>
          <div className="bd-hero-actions">
            <a className="bd-button bd-button-dark" href="#program">
              Explore the program <span aria-hidden="true">↓</span>
            </a>
            <a className="bd-button bd-button-support" href={BD_SUPPORT}>
              Support the build
            </a>
            <a className="bd-text-link" href="/prezzure-ai">
              See the PREZZURE companion <span aria-hidden="true">↗</span>
            </a>
          </div>
          <ShareRow />
          <p className="bd-hero-note">A meal matters today. So does having something to look forward to tomorrow.</p>
        </div>

        <div
          className="bd-hero-art"
          aria-label="The Building Dreams approach: start with care, create room for possibility, build toward a chosen future"
        >
          <div className="bd-orbit bd-orbit-one" />
          <div className="bd-orbit bd-orbit-two" />
          <div className="bd-art-stamp">
            THE WORK
            <br />
            STARTS HERE
          </div>
          <div className="bd-art-center">
            <span className="bd-sun-symbol" aria-hidden="true">
              ✳
            </span>
            <p>
              NEVER STOP
              <br />
              <strong>DREAMING.</strong>
            </p>
            <span className="bd-center-rule" />
            <small>
              When you stop dreaming,
              <br />
              you stop living.
            </small>
          </div>
          <div className="bd-float-card bd-float-top">
            <span>01</span>
            <strong>Care first</strong>
            <small>Meet today&apos;s needs</small>
          </div>
          <div className="bd-float-card bd-float-bottom">
            <span>02</span>
            <strong>Possibility next</strong>
            <small>Build the next step</small>
          </div>
          <span className="bd-art-coordinate bd-coord-a">34° / PEOPLE</span>
          <span className="bd-art-coordinate bd-coord-b">FUTURE, IN PROGRESS</span>
        </div>
      </section>

      <section className="bd-tiers" aria-labelledby="bd-tiers-title">
        <div className="bd-section-label">TWO DOORS · ONE MISSION</div>
        <h2 id="bd-tiers-title">
          Open to anyone. <em>Here for the hardest moments.</em>
        </h2>
        <p className="bd-tiers-lede">
          Anything can be overwhelming if you don&apos;t know it. Building Dreams turns unknown systems into known steps — at two depths, for two kinds of need.
        </p>
        <div className="bd-tier-grid">
          <article className="bd-tier-card">
            <span className="bd-tier-kicker">First door — open to anyone</span>
            <h3>The front door is for everybody</h3>
            <p>
              The digital companion and practical guidance are open to anyone, from home, on your own device. No sign-in, no gate, nothing to prove. You do not have to hit bottom to deserve a clearer next step.
            </p>
            <a className="bd-text-link" href="/prezzure-ai">
              Meet the companion <span aria-hidden="true">↗</span>
            </a>
          </article>
          <article className="bd-tier-card">
            <span className="bd-tier-kicker">Second door — the center</span>
            <h3>For the ones who hit the bottom</h3>
            <p>
              The physical center is the intensive, in-person layer: essentials, human support, and structure for people in the hardest season — where care is hands-on and nobody has to face it alone.
            </p>
          </article>
        </div>
      </section>

      <section className="bd-statement" id="why">
        <div className="bd-section-label">
          <span>01</span> WHY BUILDING DREAMS
        </div>
        <div className="bd-statement-grid">
          <h2>
            A hand up can meet a need. <em>A vision can change what feels possible.</em>
          </h2>
          <div className="bd-statement-copy">
            <p>
              People in hard seasons deserve more than being moved from one emergency to the next. They deserve care without judgment, choices without pressure, and support that helps them imagine a future beyond the circumstances they are facing today.
            </p>
            <p>
              Building Dreams is designed around that bigger picture. Essentials matter. So do identity, purpose, community, and the chance to build something new.
            </p>
          </div>
        </div>
      </section>

      <section className="bd-program" id="program">
        <div className="bd-program-heading">
          <div>
            <div className="bd-section-label">
              <span>02</span> THE FIVE PILLARS
            </div>
            <h2>
              Meet people where they are.
              <br />
              <em>Help make room for what&apos;s next.</em>
            </h2>
          </div>
          <p>
            The program brings practical support and future-focused guidance together. People can move at their own pace and choose the steps that make sense for them.
          </p>
        </div>
        <div className="bd-pillar-grid">
          {pillars.map((pillar) => (
            <article className="bd-pillar-card" key={pillar.number}>
              <div className="bd-card-top">
                <span>{pillar.number}</span>
                <span className="bd-card-spark" aria-hidden="true">
                  ✳
                </span>
              </div>
              <p className="bd-card-tag">{pillar.tag}</p>
              <h3>{pillar.title}</h3>
              <p className="bd-card-body">{pillar.body}</p>
              <span className="bd-card-bottom-line" />
            </article>
          ))}
        </div>
      </section>

      <section className="bd-journey">
        <div className="bd-journey-intro">
          <div className="bd-section-label">
            <span>03</span> A HUMAN-SIZED PATH
          </div>
          <h2>
            One next step.
            <br />
            <em>Then another.</em>
          </h2>
          <p>
            There is no single blueprint for a life. The program is built to help each person define what progress means to them, then find support to move toward it.
          </p>
        </div>
        <div className="bd-journey-list">
          {journey.map(([title, description], index) => (
            <div className="bd-journey-item" key={title}>
              <span className="bd-journey-number">0{index + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
              <span className="bd-journey-arrow" aria-hidden="true">
                ↗
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="bd-promise">
        <div className="bd-promise-symbol" aria-hidden="true">
          ✳
        </div>
        <div className="bd-promise-copy">
          <p className="bd-eyebrow bd-eyebrow-light">Our non-negotiable</p>
          <h2>
            Care is never something you have to <em>earn.</em>
          </h2>
          <p>
            Food, hygiene, and basic support must never depend on using technology, sharing personal data, following a particular belief, or proving that you have a dream. Participation is a choice. Every person&apos;s dignity comes first.
          </p>
        </div>
        <div className="bd-promise-side">
          <span>PEOPLE FIRST.</span>
          <span>TECHNOLOGY OPTIONAL.</span>
          <span>PROGRESS PERSONAL.</span>
        </div>
      </section>

      <section className="bd-pilot" id="pilot">
        <div className="bd-section-label">
          <span>04</span> START SMALL · LEARN HONESTLY
        </div>
        <div className="bd-pilot-grid">
          <div>
            <h2>
              A stronger future is built <em>together.</em>
            </h2>
            <p>
              The next step is to listen locally, form trusted partnerships, shape a manageable pilot, and learn from the people the program is meant to serve. The plan should grow from real community needs, not assumptions.
            </p>
            <a className="bd-button bd-button-light" href="/prezzure-ai">
              Explore the PREZZURE companion <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="bd-pilot-steps">
            <div>
              <span>PHASE 01</span>
              <strong>Listen &amp; connect</strong>
              <p>Learn from community members and potential partner organizations.</p>
            </div>
            <div>
              <span>PHASE 02</span>
              <strong>Run a focused pilot</strong>
              <p>Start at a scale that can be supported with care and consistency.</p>
            </div>
            <div>
              <span>PHASE 03</span>
              <strong>Measure what matters</strong>
              <p>Track meaningful outcomes, participant experience, and lessons learned.</p>
            </div>
            <div>
              <span>PHASE 04</span>
              <strong>Improve &amp; grow</strong>
              <p>Strengthen the model before expanding to new people or places.</p>
            </div>
          </div>
        </div>
        <div className="bd-status-note">
          <span className="bd-status-dot" /> Program concept and pilot planning in development
        </div>
      </section>

      <footer className="bd-footer">
        <a className="bd-brand bd-brand-footer" href="/" aria-label="Building Dreams home">
          <span className="bd-brand-mark" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span>
            <strong>BUILDING DREAMS</strong>
            <small>STRUCTURE · DIGNITY · OPPORTUNITY</small>
          </span>
        </a>
        <p>Never stop dreaming. Build the next step with care.</p>
        <div className="bd-footer-side">
          <ShareRow className="bd-share-footer" />
          <nav className="bd-footer-links" aria-label="Contact and social">
            <a href="mailto:Buildingdreams@weriseabove.life">Buildingdreams@weriseabove.life</a>
            <a href="https://x.com/ALLWAYZintheMIX" target="_blank" rel="noreferrer">X — @ALLWAYZintheMIX</a>
            <a href="https://www.instagram.com/allwayzinthemixx" target="_blank" rel="noreferrer">Instagram — @allwayzinthemixx</a>
            <a href={BD_SUPPORT}>Support the build</a>
          </nav>
          <a className="bd-footer-link" href="/prezzure-ai">
            Meet PREZZURE AI ↗
          </a>
        </div>
        <small className="bd-legal-note">
          Building Dreams is presented here as a developing program concept. Legal status, funding, and partnerships are not represented as established.
        </small>
      </footer>
    </main>
  );
}
