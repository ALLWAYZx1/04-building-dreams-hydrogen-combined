import {useNonce} from '~/lib/csp';
import {useEffect} from 'react';
import type {ReactNode} from 'react';
import type {LinksFunction, MetaFunction} from 'react-router';
import {Links, Meta, Outlet, Scripts, ScrollRestoration} from 'react-router';
import buildingDreamsStyles from './styles/building-dreams.css?url';
import crisisHelpStyles from './styles/crisis-help.css?url';

export const links: LinksFunction = () => [
  {rel: 'stylesheet', href: buildingDreamsStyles},
  {rel: 'stylesheet', href: crisisHelpStyles},
  {rel: 'icon', type: 'image/svg+xml', href: '/building-dreams-favicon-512.png'},
];

export const meta: MetaFunction = () => [
  {title: 'Building Dreams | Structure, Dignity, Opportunity'},
  {
    name: 'description',
    content:
      'Building Dreams is a developing community program bringing essential support together with guidance, connection, and room to imagine a different future.',
  },
];

function CrisisHelpStrip() {
  return (
    <aside className="crisis-help-strip" aria-label="Urgent human help resources">
      <strong>Need urgent help?</strong>
      <span>Immediate danger or urgent medical help:</span>
      <a href="tel:911" aria-label="Call 911 for emergencies">Call 911</a>
      <span>Mental-health crisis support:</span>
      <a href="tel:988" aria-label="Call 988 for crisis support">Call 988</a>
      <a href="sms:988" aria-label="Text 988 for crisis support">Text 988</a>
      <span>Human support:</span>
      <a href="mailto:Buildingdreams@weriseabove.life">Buildingdreams@weriseabove.life</a>
    </aside>
  );
}

export function Layout({children}: {children: ReactNode}) {
  const nonce = useNonce();
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body style={{margin: 0}}>
        <a className="bd-skip-link" href="#main-content">
          Skip to main content
        </a>
        <CrisisHelpStrip />
        <div id="main-content" tabIndex={-1}>
          {children}
        </div>
        <ScrollRestoration nonce={nonce} />
        <Scripts nonce={nonce} />
      </body>
    </html>
  );
}

export default function App() {
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      void navigator.serviceWorker.register('/sw.js').catch(() => undefined);
    }
  }, []);
  return <Outlet />;
}

export function ErrorBoundary() { return <main><h1>Page unavailable</h1><a href="/">Return to Building Dreams</a></main>; }
