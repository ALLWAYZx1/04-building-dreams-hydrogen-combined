import type {LinksFunction, MetaFunction} from 'react-router';
import buildingDreamsStyles from '../styles/building-dreams.css?url';

export const links: LinksFunction = () => [
  {rel: 'stylesheet', href: buildingDreamsStyles},
  {rel: 'canonical', href: 'https://www.buildingdreams.life/'},
];

export const meta: MetaFunction = () => [
  {title: 'Building Dreams | Structure, Dignity, Opportunity'},
  {
    name: 'description',
    content:
      "I'm ALLWAYZ. I'm building Building Dreams in public — a reset center for the mind. Not open yet. No fake finish line.",
  },
  {property: 'og:type', content: 'website'},
  {property: 'og:site_name', content: 'Building Dreams'},
  {property: 'og:title', content: 'Building Dreams — People deserve more than survival.'},
  {
    property: 'og:description',
    content:
      'Never stop dreaming. When you stop dreaming, you stop living. Care is never something you have to earn.',
  },
  {property: 'og:url', content: 'https://www.buildingdreams.life/'},
  {name: 'twitter:card', content: 'summary_large_image'},
  {name: 'twitter:title', content: 'Building Dreams — People deserve more than survival.'},
  {
    name: 'twitter:description',
    content:
      'Never stop dreaming. When you stop dreaming, you stop living. Care is never something you have to earn.',
  },
  {
    'script:ld+json': {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Building Dreams',
      url: 'https://www.buildingdreams.life/',
      email: 'Buildingdreams@weriseabove.life',
      description:
        "I'm ALLWAYZ. I'm building Building Dreams in public — a reset center for the mind. Not open yet. No fake finish line.",
    },
  },
];
const BD_URL = 'https://www.buildingdreams.life/';
const BD_TEXT = 'Building Dreams — People deserve more than survival.';
const BD_X = 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(BD_TEXT) + '&url=' + encodeURIComponent(BD_URL);
const BD_FB = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(BD_URL);
const BD_WA = 'https://wa.me/?text=' + encodeURIComponent(BD_TEXT + ' ' + BD_URL);
const BD_TG = 'https://t.me/share/url?url=' + encodeURIComponent(BD_URL) + '&text=' + encodeURIComponent(BD_TEXT);
const BD_SUPPORT = 'mailto:Buildingdreams@weriseabove.life?subject=' + encodeURIComponent('Support Building Dreams');
const BD_PARTNER = 'mailto:Buildingdreams@weriseabove.life?subject=' + encodeURIComponent('Partnership conversation — Building Dreams');
const BD_VOLUNTEER = 'mailto:Buildingdreams@weriseabove.life?subject=' + encodeURIComponent('Volunteering — Building Dreams');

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
    body: 'Skills. Music. Work. Your hands making something real again. Create from the heart.',
  },
  {
    number: '04',
    title: 'Connect',
    tag: 'Make the circle wider',
    body: 'Real people. Real community. Nobody resets alone.',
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

const centerSpaces = [
  {
    number: '01',
    title: 'A welcoming reception',
    tag: 'Start at the door',
    body: 'The first moment sets the tone: a real greeting, clear information, and no judgment about what brought someone through the door.',
  },
  {
    number: '02',
    title: 'A comfortable waiting area',
    tag: 'Room to breathe',
    body: 'Soft seating, snacks, and something warm to drink — a place to sit down, settle, and take the next step at a human pace.',
  },
  {
    number: '03',
    title: 'Private wellness pods',
    tag: 'Quiet, on your time',
    body: 'Private, timed pods for rest and mental reset — quiet space that belongs to one person at a time, with no audience and no rush.',
  },
  {
    number: '04',
    title: 'Showers & laundry',
    tag: 'Care for the basics',
    body: 'Access to showers, laundry, and clean clothing — because dignity starts with the essentials, not with paperwork.',
  },
  {
    number: '05',
    title: 'Growth workstations',
    tag: 'Space to build',
    body: 'Workstations for learning, job searches, creative projects, and the practical steps of building what comes next.',
  },
  {
    number: '06',
    title: 'Treatment & support spaces',
    tag: 'Support, in person',
    body: 'Private rooms designed for one-on-one conversations and support — human help, face to face, at a pace people can handle.',
  },
];

export default function Index() {
  return (
    <main className="bd-site">
      <header className="bd-header">
        <a className="bd-brand" href="/" aria-label="Building Dreams home">
          <img
            className="bd-brand-badge"
            src="/favicon.svg"
            alt=""
            aria-hidden="true"
          />
          <span>
            <strong>BUILDING DREAMS</strong>
            <small>STRUCTURE · DIGNITY · OPPORTUNITY</small>
          </span>
        </a>
        <nav className="bd-nav" aria-label="Main navigation">
          <a href="#why">Why we exist</a>
          <a href="#program">The pillars</a>
          <a href="#pilot">The build</a>
          <a className="bd-nav-cta" href="/prezzure-ai">
            Meet PREZZURE <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <section className="bd-hero" aria-labelledby="bd-hero-title">
        <figure
          className="bd-hero-media"
          role="img"
          aria-label="Building Dreams — a golden futuristic city. Reprogramming the new world."
        >
          {/* Hero art binaries (building-dreams-golden-city-3.0.webp +
              building-dreams-logo-hero.webp) were never committed to
              combined/public/, so both paths 404 on Render and Vercel.
              The GitHub connector pushes text only, so the real files
              must land via a local git push / web upload; restore these
              two <img> tags in that same change. Until then the figure
              keeps its proportions via CSS aspect-ratio and makes zero
              broken image requests. No substitute art is invented. */}
          <figcaption className="bd-hero-caption">REPROGRAMMING THE NEW WORLD</figcaption>
        </figure>
        <div className="bd-hero-copy">
          <p className="bd-eyebrow">
            <span className="bd-eyebrow-line" /> I'M ALLWAYZ · BUILDING IN PUBLIC
          </p>
          <h1 id="bd-hero-title">
            NEVER STOP <em>DREAMING.</em>
          </h1>
          <p className="bd-hero-lede">
            When you stop dreaming, you stop living. I&apos;m ALLWAYZ — building a reset center for the mind. Shower. Meal. Breathe. Then build. Care is never something you have to earn.
          </p>
          <div className="bd-hero-actions">
            <a className="bd-button bd-button-dark" href="/prezzure-ai">
              I need a next step <span aria-hidden="true">↗</span>
            </a>
            <a className="bd-button bd-button-support" href="#reset-center">
              See the center we&apos;re building
            </a>
            <a className="bd-text-link" href="/prezzure-ai">
              Meet PREZZURE, my companion tech <span aria-hidden="true">↗</span>
            </a>
          </div>
          <ShareRow />
          <p className="bd-hero-note">Truth: not open yet, no location, no hours, no funding yet. PREZZURE companion is live to try. Urgent help: call 911. Crisis: call or text 988.</p>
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
          Pick a door. <em>No wrong one.</em>
        </h2>
        <p className="bd-tiers-lede">
          Care is never something you have to earn. Start where you are.
        </p>
        <div className="bd-tier-grid">
          <article className="bd-tier-card">
            <span className="bd-tier-kicker">Door one — right now</span>
            <h3>I need a next step</h3>
            <p>
              PREZZURE helps break the overwhelming thing into one clear step. No sign-in. Nothing to prove. She is companion tech under Building Dreams — not medical, legal, or crisis care.
            </p>
            <a className="bd-text-link" href="/prezzure-ai">
              Talk to PREZZURE <span aria-hidden="true">↗</span>
            </a>
          </article>
          <article className="bd-tier-card">
            <span className="bd-tier-kicker">Door two — the vision</span>
            <h3>See the center we&apos;re building</h3>
            <p>
              Golden City, still under construction. Showers, meals, quiet, then build. Not open yet — I'm showing the build, not faking the finish.
            </p>
            <a className="bd-text-link" href="#reset-center">
              See the build <span aria-hidden="true">↓</span>
            </a>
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
            Restore. Fuel. Build. Connect. Grow. Your pace, your steps.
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

      <section className="bd-center" id="reset-center">
        <div className="bd-center-heading">
          <div>
            <div className="bd-section-label">
              <span>05</span> THE RESET CENTER
            </div>
            <h2>
              A place to reset. A place to rebuild.
              <br />
              <em>A place to rise.</em>
            </h2>
          </div>
          <p>
            Building Dreams is designing a physical center — a calm, respectful space where essential care and room to think live under one roof. It is not open yet: there is no location and there are no hours. What follows is the shape of the space being developed.
          </p>
        </div>
        <div className="bd-space-grid">
          {centerSpaces.map((space) => (
            <article className="bd-space-card" key={space.number}>
              <div className="bd-card-top">
                <span>{space.number}</span>
                <span className="bd-card-spark" aria-hidden="true">
                  ✳
                </span>
              </div>
              <p className="bd-card-tag">{space.tag}</p>
              <h3>{space.title}</h3>
              <p className="bd-card-body">{space.body}</p>
              <span className="bd-card-bottom-line" />
            </article>
          ))}
        </div>
        <div className="bd-status-note">
          <span className="bd-status-dot" /> The Reset Center is in design and development — no location is open yet
        </div>
      </section>

      <section className="bd-involved" id="get-involved">
        <div className="bd-section-label">
          <span>06</span> GET INVOLVED
        </div>
        <h2>
          Be part of <em>the build.</em>
        </h2>
        <p className="bd-involved-lede">
          Building Dreams is at the beginning — a program concept being shaped with the community it is meant to serve. There are no forms and no sign-up sheets. There is a real person at the other end of an email.
        </p>
        <div className="bd-involved-grid">
          <article className="bd-tier-card">
            <span className="bd-tier-kicker">Community partners</span>
            <h3>Shape the pilot with us</h3>
            <p>
              Local rescue missions, healthcare teams, educators, employers, and community groups will shape what the pilot becomes. Partnerships are conversations at this stage — nothing is established, and nothing will be announced before it is real. If your organization sees a fit, start the conversation.
            </p>
            <a className="bd-text-link" href={BD_PARTNER}>
              Start a conversation <span aria-hidden="true">↗</span>
            </a>
          </article>
          <article className="bd-tier-card">
            <span className="bd-tier-kicker">Volunteers</span>
            <h3>Show up for people</h3>
            <p>
              The center will be powered by people who greet, listen, stock shelves, and sit with someone on a hard day. Roles will be defined as the pilot takes shape — reaching out now simply puts you in the conversation early.
            </p>
            <a className="bd-text-link" href={BD_VOLUNTEER}>
              Raise your hand <span aria-hidden="true">↗</span>
            </a>
          </article>
          <article className="bd-tier-card">
            <span className="bd-tier-kicker">Supporters</span>
            <h3>Back the build</h3>
            <p>
              Donations are not set up — Building Dreams has no established legal status or funding channels, and this page will not pretend otherwise. What genuinely helps now is attention: share the idea, make an introduction, or write to us with honest feedback.
            </p>
            <a className="bd-text-link" href={BD_SUPPORT}>
              Support the build <span aria-hidden="true">↗</span>
            </a>
          </article>
        </div>
      </section>

      <footer className="bd-footer">
        <a className="bd-brand bd-brand-footer" href="/" aria-label="Building Dreams home">
          <img
            className="bd-brand-badge"
            src="/favicon.svg"
            alt=""
            aria-hidden="true"
          />
          <span>
            <strong>BUILDING DREAMS</strong>
            <small>STRUCTURE · DIGNITY · OPPORTUNITY</small>
          </span>
        </a>
        <p>Never stop dreaming. Build the next step with care.</p>
        <div className="bd-footer-side">
          <ShareRow className="bd-share-footer" />
          <nav className="bd-footer-links" aria-label="Contact and social">
            <a href="#reset-center">The Reset Center</a>
            <a href="#get-involved">Get Involved</a>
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
