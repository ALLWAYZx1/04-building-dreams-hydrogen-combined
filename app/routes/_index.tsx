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
  {property: 'og:image', content: 'https://buildingdreams.life/building-dreams-crest.png'},
  {name: 'twitter:card', content: 'summary_large_image'},
  {name: 'twitter:title', content: 'Building Dreams — People deserve more than survival.'},
  {
    name: 'twitter:description',
    content:
      'Building Dreams helps people meet essential needs, rediscover what is possible, and take practical steps toward a future they choose.',
  },
  {name: 'twitter:image', content: 'https://buildingdreams.life/building-dreams-crest.png'},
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
          <a className="bd-nav-cta" href="/prezzure">
            Meet PREZZURE <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <section className="bd-hero" aria-labelledby="bd-hero-title">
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
            <a className="bd-text-link" href="/prezzure">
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

      <section
        className="bd-crest-band"
        aria-label="The Building Dreams crest: a golden city rising over the sun, above the words Building Dreams"
      >
        <img
          className="bd-crest"
          src="/building-dreams-crest.png"
          alt="Building Dreams — Golden City Crest"
          width={900}
          height={670}
          loading="lazy"
        />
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
              Resources, guidance, and the PREZZURE companion are open to anyone, from home, on your own device. No sign-in, no gate, nothing to prove. You do not have to hit bottom to deserve a clearer next step.
            </p>
            <a className="bd-text-link" href="/prezzure">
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
            <a className="bd-button bd-button-light" href="/prezzure">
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
          <a className="bd-footer-link" href="/prezzure">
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
