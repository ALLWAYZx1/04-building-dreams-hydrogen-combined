import {useNonce} from '@shopify/hydrogen';
import type {ReactNode} from 'react';
import type {LinksFunction, MetaFunction} from 'react-router';
import {Links, Meta, Outlet, Scripts, ScrollRestoration} from 'react-router';
import buildingDreamsStyles from './styles/building-dreams.css?url';

export const links: LinksFunction = () => [
  {rel: 'stylesheet', href: buildingDreamsStyles},
  {rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg'},
];

export const meta: MetaFunction = () => [
  {title: 'Building Dreams | Structure, Dignity, Opportunity'},
  {
    name: 'description',
    content:
      'Building Dreams is a developing community program bringing essential support together with guidance, connection, and room to imagine a different future.',
  },
];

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
        {children}
        <ScrollRestoration nonce={nonce} />
        <Scripts nonce={nonce} />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary() { return <main><h1>Page unavailable</h1><a href="/">Return to Building Dreams</a></main>; }
