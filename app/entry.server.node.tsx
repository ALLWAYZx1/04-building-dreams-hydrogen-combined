/**
 * PRESERVED Node.js server entry — NOT wired into the build.
 *
 * React Router only loads app/entry.server.tsx; this copy keeps the
 * pipeable-stream implementation from the deploy/vercel-node line for
 * reference (e.g. a future Node-only target using @react-router/node).
 * It imports PassThrough from node:stream, so it must never be bundled
 * into the Oxygen worker: the Oxygen deploy fails with
 *   No such module "node:stream" imported from "worker.mjs"
 * The live entry is app/entry.server.tsx (web streams, both targets).
 *
 * Updated for Hydrogen 2026.10 alongside the live entry: CSP comes from
 * the new createContentSecurityPolicy API with this storefront's
 * directive arrays, the nonce provider is the app-owned one in
 * app/lib/csp.ts, and request context arrives as a
 * RouterContextProvider.
 */

import {PassThrough} from 'node:stream';
import type {EntryContext, RouterContextProvider} from 'react-router';
import {ServerRouter} from 'react-router';
import {createReadableStreamFromReadable} from '@react-router/node';
import {isbot} from 'isbot';
import type {RenderToPipeableStreamOptions} from 'react-dom/server';
import {renderToPipeableStream} from 'react-dom/server';
import {createContentSecurityPolicy} from '@shopify/hydrogen';

import {NonceProvider} from '~/lib/csp';
import {envContext} from '~/lib/env';
import {getMockShopDomain, getStoreDomain, shouldUseMockShop} from '~/lib/shop';

const ABORT_DELAY = 5_000;

export default function handleRequest(
  request: Request,
  responseStatusCode: number,
  responseHeaders: Headers,
  reactRouterContext: EntryContext,
  context: RouterContextProvider,
) {
  return new Promise((resolve, reject) => {
    let shellRendered = false;
    const userAgent = request.headers.get('user-agent');
    const env = context.get(envContext);

    const csp = createContentSecurityPolicy({
      shop: {
        storeDomain: shouldUseMockShop(env)
          ? getMockShopDomain(env)
          : getStoreDomain(env),
        checkoutDomain: env.PUBLIC_CHECKOUT_DOMAIN,
      },
      directives: {
        scriptSrc: [
          "'self'",
          'https://cdn.shopify.com',
          'https://www.googletagmanager.com',
          'https://connect.facebook.net',
          'https://static.klaviyo.com',
          'https://a.klaviyo.com',
        ],
        connectSrc: [
          'https://*.shopifysvc.com',
          'https://www.google-analytics.com',
          'https://*.google-analytics.com',
          'https://www.googletagmanager.com',
          'https://www.google.com',
          'https://connect.facebook.net',
          'https://www.facebook.com',
          'https://a.klaviyo.com',
          'https://static.klaviyo.com',
        ],
        frameSrc: [
          'https://*.shopifysvc.com',
          'https://www.googletagmanager.com',
        ],
        imgSrc: [
          "'self'",
          'data:',
          'blob:',
          'https://cdn.shopify.com',
          'https://www.facebook.com',
          'https://www.google-analytics.com',
          'https://www.google.com',
          'https://www.googletagmanager.com',
          'https://d3k81ch9hvuctc.cloudfront.net',
        ],
      },
    });

    const readyOption: keyof RenderToPipeableStreamOptions =
      userAgent && isbot(userAgent) ? 'onAllReady' : 'onShellReady';

    const {pipe, abort} = renderToPipeableStream(
      <NonceProvider value={csp.nonce}>
        <ServerRouter
          context={reactRouterContext}
          url={request.url}
          nonce={csp.nonce}
        />
      </NonceProvider>,
      {
        nonce: csp.nonce,
        [readyOption]() {
          shellRendered = true;
          const body = new PassThrough();
          const stream = createReadableStreamFromReadable(body);

          responseHeaders.set('Content-Type', 'text/html');
          csp.applyResponseHeaders(responseHeaders);

          resolve(
            new Response(stream, {
              headers: responseHeaders,
              status: responseStatusCode,
            }),
          );

          pipe(body);
        },
        onShellError(error: unknown) {
          reject(error);
        },
        onError(error: unknown) {
          responseStatusCode = 500;
          if (shellRendered) {
            console.error(error);
          }
        },
      },
    );

    setTimeout(abort, ABORT_DELAY);
  });
}
