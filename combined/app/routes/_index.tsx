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
        <figure
          className="bd-hero-media"
          role="img"
          aria-label="Building Dreams — a golden futuristic city. Reprogramming the new world."
        >
          <svg
            className="bd-hero-city"
            viewBox="0 0 1200 560"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            focusable="false"
          >
            <defs>
              <linearGradient id="bd-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#03050c" />
                <stop offset="0.38" stopColor="#0a0f24" />
                <stop offset="0.66" stopColor="#201736" />
                <stop offset="0.86" stopColor="#5c3a15" />
                <stop offset="1" stopColor="#a8741f" />
              </linearGradient>
              <radialGradient id="bd-sun-disc" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0" stopColor="#fff3c4" />
                <stop offset="0.55" stopColor="#ffd977" />
                <stop offset="1" stopColor="#f0a832" />
              </radialGradient>
              <radialGradient id="bd-sun-glow" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0" stopColor="#ffcd5c" stopOpacity="0.5" />
                <stop offset="0.6" stopColor="#ffcd5c" stopOpacity="0.16" />
                <stop offset="1" stopColor="#ffcd5c" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="bd-horizon" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ffb93e" stopOpacity="0" />
                <stop offset="0.55" stopColor="#ffb93e" stopOpacity="0.26" />
                <stop offset="1" stopColor="#ffb93e" stopOpacity="0" />
              </linearGradient>
            </defs>

            <rect width="1200" height="560" fill="url(#bd-sky)" />

            <g fill="#ffedb5">
              <circle cx="40" cy="60" r="1.4" opacity="0.8" />
              <circle cx="120" cy="140" r="1" opacity="0.5" />
              <circle cx="190" cy="44" r="1.6" opacity="0.9" />
              <circle cx="260" cy="110" r="1" opacity="0.4" />
              <circle cx="320" cy="66" r="1.3" opacity="0.7" />
              <circle cx="385" cy="150" r="1" opacity="0.5" />
              <circle cx="450" cy="40" r="1.5" opacity="0.85" />
              <circle cx="520" cy="96" r="1" opacity="0.45" />
              <circle cx="575" cy="150" r="1.2" opacity="0.6" />
              <circle cx="640" cy="52" r="1" opacity="0.5" />
              <circle cx="700" cy="120" r="1.4" opacity="0.75" />
              <circle cx="760" cy="38" r="1.1" opacity="0.6" />
              <circle cx="815" cy="92" r="1" opacity="0.4" />
              <circle cx="870" cy="150" r="1.5" opacity="0.8" />
              <circle cx="930" cy="58" r="1" opacity="0.55" />
              <circle cx="985" cy="118" r="1.3" opacity="0.7" />
              <circle cx="1045" cy="42" r="1" opacity="0.5" />
              <circle cx="1100" cy="96" r="1.6" opacity="0.9" />
              <circle cx="1150" cy="160" r="1" opacity="0.45" />
              <circle cx="90" cy="210" r="1" opacity="0.35" />
              <circle cx="230" cy="196" r="1.2" opacity="0.4" />
              <circle cx="410" cy="190" r="1" opacity="0.35" />
              <circle cx="690" cy="196" r="1" opacity="0.4" />
              <circle cx="905" cy="205" r="1.1" opacity="0.4" />
              <circle cx="1120" cy="220" r="1" opacity="0.35" />
              <circle cx="540" cy="180" r="0.9" opacity="0.35" />
              <circle cx="160" cy="250" r="0.9" opacity="0.3" />
              <circle cx="350" cy="240" r="1" opacity="0.3" />
              <circle cx="790" cy="240" r="0.9" opacity="0.3" />
              <circle cx="1000" cy="250" r="1" opacity="0.3" />
              <circle cx="60" cy="300" r="0.8" opacity="0.25" />
              <circle cx="1180" cy="300" r="0.9" opacity="0.3" />
              <circle cx="300" cy="300" r="0.8" opacity="0.22" />
              <circle cx="880" cy="300" r="0.8" opacity="0.22" />
            </g>
            <path d="M205,80 L205,96 M197,88 L213,88" stroke="#ffe9b0" strokeWidth="1.5" opacity="0.8" />
            <path d="M1015,66 L1015,78 M1009,72 L1021,72" stroke="#ffe9b0" strokeWidth="1.2" opacity="0.7" />

            <polygon points="522,84 468,0 576,0" fill="#ffd977" opacity="0.05" />
            <polygon points="1049,122 1008,16 1090,16" fill="#ffd977" opacity="0.04" />

            <circle cx="600" cy="452" r="175" fill="url(#bd-sun-glow)" />
            <circle cx="600" cy="452" r="84" fill="url(#bd-sun-disc)" />
            <ellipse cx="600" cy="452" rx="168" ry="24" fill="none" stroke="#f7cd62" strokeOpacity="0.35" strokeWidth="1.5" transform="rotate(-8 600 452)" />
            <rect x="0" y="380" width="1200" height="180" fill="url(#bd-horizon)" />

            <g fill="#2a2044" opacity="0.85">
              <rect x="0" y="330" width="70" height="142" />
              <rect x="78" y="286" width="54" height="186" />
              <rect x="140" y="352" width="86" height="120" />
              <rect x="234" y="300" width="48" height="172" />
              <rect x="290" y="338" width="64" height="134" />
              <rect x="362" y="268" width="58" height="204" />
              <rect x="428" y="344" width="92" height="128" />
              <rect x="468" y="238" width="10" height="234" />
              <rect x="528" y="306" width="52" height="166" />
              <rect x="588" y="352" width="78" height="120" />
              <path d="M640,472 L640,392 Q685,338 730,392 L730,472 Z" />
              <rect x="738" y="340" width="88" height="132" />
              <rect x="834" y="312" width="50" height="160" />
              <rect x="892" y="356" width="72" height="116" />
              <rect x="972" y="298" width="60" height="174" />
              <rect x="1040" y="346" width="84" height="126" />
              <rect x="1132" y="318" width="68" height="154" />
            </g>

            <g fill="#181129">
              <rect x="16" y="300" width="96" height="212" />
              <rect x="128" y="238" width="74" height="274" />
              <rect x="140" y="214" width="50" height="24" />
              <rect x="218" y="330" width="110" height="182" />
              <polygon points="344,512 344,286 386,262 428,286 428,512" />
              <rect x="452" y="318" width="120" height="194" />
              <rect x="596" y="246" width="92" height="266" />
              <rect x="640" y="196" width="4" height="50" />
              <rect x="706" y="322" width="104" height="190" />
              <rect x="828" y="272" width="80" height="240" />
              <rect x="924" y="336" width="116" height="176" />
              <rect x="1056" y="282" width="72" height="230" />
              <rect x="1140" y="348" width="60" height="164" />
            </g>
            <g fill="#ffcf6e">
              <rect x="34" y="330" width="4" height="6" opacity="0.5" />
              <rect x="58" y="368" width="4" height="6" opacity="0.35" />
              <rect x="146" y="268" width="4" height="6" opacity="0.55" />
              <rect x="170" y="312" width="4" height="6" opacity="0.4" />
              <rect x="150" y="402" width="4" height="6" opacity="0.45" />
              <rect x="244" y="362" width="4" height="6" opacity="0.4" />
              <rect x="282" y="408" width="4" height="6" opacity="0.5" />
              <rect x="368" y="330" width="4" height="6" opacity="0.45" />
              <rect x="396" y="392" width="4" height="6" opacity="0.35" />
              <rect x="486" y="352" width="4" height="6" opacity="0.5" />
              <rect x="524" y="420" width="4" height="6" opacity="0.4" />
              <rect x="622" y="286" width="4" height="6" opacity="0.55" />
              <rect x="652" y="348" width="4" height="6" opacity="0.4" />
              <rect x="618" y="438" width="4" height="6" opacity="0.45" />
              <rect x="736" y="356" width="4" height="6" opacity="0.4" />
              <rect x="768" y="414" width="4" height="6" opacity="0.5" />
              <rect x="852" y="308" width="4" height="6" opacity="0.5" />
              <rect x="878" y="380" width="4" height="6" opacity="0.35" />
              <rect x="956" y="368" width="4" height="6" opacity="0.45" />
              <rect x="1002" y="424" width="4" height="6" opacity="0.4" />
              <rect x="1080" y="318" width="4" height="6" opacity="0.5" />
              <rect x="1104" y="392" width="4" height="6" opacity="0.35" />
              <rect x="1162" y="384" width="4" height="6" opacity="0.45" />
              <circle cx="642" cy="192" r="4" opacity="0.9" />
            </g>

            <g fill="#0a0616">
              <path d="M36,560 L36,300 L64,300 L64,238 L198,238 L198,300 L226,300 L226,560 Z" />
              <polygon points="258,560 258,356 306,332 354,356 354,560" />
              <path d="M452,560 L452,196 L478,196 L478,150 L566,150 L566,196 L592,196 L592,560 Z" />
              <rect x="516" y="84" width="12" height="66" />
              <rect x="636" y="268" width="104" height="292" />
              <rect x="756" y="308" width="88" height="252" />
              <polygon points="876,560 876,238 943,206 1010,238 1010,560" />
              <rect x="1036" y="168" width="26" height="392" />
              <polygon points="1036,168 1049,128 1062,168" />
              <rect x="1086" y="330" width="114" height="230" />
            </g>
            <rect x="514" y="214" width="16" height="300" fill="#ffcf6e" opacity="0.1" />
            <path d="M592,196 L592,560" stroke="#f7cd62" strokeWidth="2.5" opacity="0.5" />
            <path d="M226,300 L226,560" stroke="#f7cd62" strokeWidth="2" opacity="0.25" />

            <g fill="#ffcf6e">
              <rect x="84" y="262" width="5" height="7" opacity="0.85" />
              <rect x="112" y="262" width="5" height="7" opacity="0.5" />
              <rect x="140" y="262" width="5" height="7" opacity="0.7" />
              <rect x="168" y="262" width="5" height="7" opacity="0.4" />
              <rect x="84" y="292" width="5" height="7" opacity="0.45" />
              <rect x="140" y="292" width="5" height="7" opacity="0.8" />
              <rect x="168" y="292" width="5" height="7" opacity="0.6" />
              <rect x="60" y="330" width="5" height="7" opacity="0.65" />
              <rect x="96" y="330" width="5" height="7" opacity="0.4" />
              <rect x="132" y="330" width="5" height="7" opacity="0.9" />
              <rect x="168" y="330" width="5" height="7" opacity="0.5" />
              <rect x="196" y="330" width="5" height="7" opacity="0.7" />
              <rect x="60" y="386" width="5" height="7" opacity="0.5" />
              <rect x="96" y="386" width="5" height="7" opacity="0.75" />
              <rect x="132" y="386" width="5" height="7" opacity="0.4" />
              <rect x="196" y="386" width="5" height="7" opacity="0.85" />
              <rect x="60" y="442" width="5" height="7" opacity="0.8" />
              <rect x="132" y="442" width="5" height="7" opacity="0.55" />
              <rect x="168" y="442" width="5" height="7" opacity="0.7" />
              <rect x="96" y="498" width="5" height="7" opacity="0.6" />
              <rect x="196" y="498" width="5" height="7" opacity="0.45" />
              <rect x="276" y="372" width="5" height="7" opacity="0.7" />
              <rect x="300" y="372" width="5" height="7" opacity="0.45" />
              <rect x="324" y="372" width="5" height="7" opacity="0.85" />
              <rect x="276" y="426" width="5" height="7" opacity="0.5" />
              <rect x="324" y="426" width="5" height="7" opacity="0.65" />
              <rect x="300" y="480" width="5" height="7" opacity="0.8" />
              <rect x="276" y="526" width="5" height="7" opacity="0.4" />
              <rect x="472" y="226" width="5" height="7" opacity="0.9" />
              <rect x="500" y="226" width="5" height="7" opacity="0.55" />
              <rect x="556" y="226" width="5" height="7" opacity="0.75" />
              <rect x="472" y="278" width="5" height="7" opacity="0.5" />
              <rect x="528" y="278" width="5" height="7" opacity="0.85" />
              <rect x="556" y="278" width="5" height="7" opacity="0.4" />
              <rect x="500" y="330" width="5" height="7" opacity="0.7" />
              <rect x="556" y="330" width="5" height="7" opacity="0.9" />
              <rect x="472" y="382" width="5" height="7" opacity="0.65" />
              <rect x="528" y="382" width="5" height="7" opacity="0.5" />
              <rect x="500" y="434" width="5" height="7" opacity="0.85" />
              <rect x="556" y="434" width="5" height="7" opacity="0.6" />
              <rect x="472" y="486" width="5" height="7" opacity="0.45" />
              <rect x="528" y="486" width="5" height="7" opacity="0.8" />
              <rect x="556" y="526" width="5" height="7" opacity="0.7" />
              <rect x="656" y="292" width="5" height="7" opacity="0.8" />
              <rect x="684" y="292" width="5" height="7" opacity="0.5" />
              <rect x="712" y="292" width="5" height="7" opacity="0.65" />
              <rect x="656" y="346" width="5" height="7" opacity="0.45" />
              <rect x="712" y="346" width="5" height="7" opacity="0.9" />
              <rect x="684" y="400" width="5" height="7" opacity="0.7" />
              <rect x="656" y="454" width="5" height="7" opacity="0.85" />
              <rect x="712" y="454" width="5" height="7" opacity="0.5" />
              <rect x="684" y="508" width="5" height="7" opacity="0.6" />
              <rect x="776" y="332" width="5" height="7" opacity="0.7" />
              <rect x="804" y="332" width="5" height="7" opacity="0.45" />
              <rect x="776" y="386" width="5" height="7" opacity="0.9" />
              <rect x="804" y="440" width="5" height="7" opacity="0.6" />
              <rect x="776" y="494" width="5" height="7" opacity="0.5" />
              <rect x="804" y="526" width="5" height="7" opacity="0.75" />
              <rect x="900" y="262" width="5" height="7" opacity="0.65" />
              <rect x="932" y="262" width="5" height="7" opacity="0.85" />
              <rect x="964" y="262" width="5" height="7" opacity="0.5" />
              <rect x="900" y="316" width="5" height="7" opacity="0.9" />
              <rect x="964" y="316" width="5" height="7" opacity="0.6" />
              <rect x="932" y="370" width="5" height="7" opacity="0.7" />
              <rect x="900" y="424" width="5" height="7" opacity="0.5" />
              <rect x="964" y="424" width="5" height="7" opacity="0.8" />
              <rect x="932" y="478" width="5" height="7" opacity="0.55" />
              <rect x="900" y="526" width="5" height="7" opacity="0.7" />
              <rect x="1045" y="190" width="3" height="5" opacity="0.8" />
              <rect x="1045" y="220" width="3" height="5" opacity="0.55" />
              <rect x="1045" y="250" width="3" height="5" opacity="0.85" />
              <rect x="1045" y="310" width="3" height="5" opacity="0.6" />
              <rect x="1045" y="370" width="3" height="5" opacity="0.9" />
              <rect x="1045" y="430" width="3" height="5" opacity="0.5" />
              <rect x="1045" y="490" width="3" height="5" opacity="0.75" />
              <rect x="1106" y="354" width="5" height="7" opacity="0.7" />
              <rect x="1134" y="354" width="5" height="7" opacity="0.45" />
              <rect x="1162" y="354" width="5" height="7" opacity="0.85" />
              <rect x="1106" y="408" width="5" height="7" opacity="0.5" />
              <rect x="1162" y="408" width="5" height="7" opacity="0.65" />
              <rect x="1134" y="462" width="5" height="7" opacity="0.8" />
              <rect x="1106" y="516" width="5" height="7" opacity="0.6" />
              <circle cx="522" cy="78" r="14" opacity="0.3" />
              <circle cx="522" cy="78" r="6" fill="#ffd977" opacity="1" />
              <circle cx="1049" cy="122" r="4" fill="#ffd977" opacity="0.95" />
            </g>
          </svg>
          <figcaption className="bd-hero-caption">REPROGRAMMING THE NEW WORLD</figcaption>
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
            <a className="bd-text-link" href="#reset-center">
              See the center taking shape <span aria-hidden="true">↓</span>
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
