import {createContentSecurityPolicy} from '@shopify/hydrogen';
import {isbot} from 'isbot';
import {renderToReadableStream} from 'react-dom/server';
import {ServerRouter, type EntryContext, type RouterContextProvider} from 'react-router';

import {NonceProvider} from '~/lib/csp';
import {envContext} from '~/lib/env';
import {getMockShopDomain, getStoreDomain, shouldUseMockShop} from '~/lib/shop';

export default async function handleRequest(
  request: Request,
  responseStatusCode: number,
  responseHeaders: Headers,
  reactRouterContext: EntryContext,
  context: RouterContextProvider,
) {
  const env = context.get(envContext);

  // IMPORTANT: in Hydrogen 2026.10, custom directive arrays EXTEND that
  // directive's defaults (Shopify domains, 'self', nonce/'unsafe-inline'
  // fallbacks); they replace only defaults that are solely 'none'. The arrays
  // below are the ones this template has always shipped: preserve 'self',
  // data:, blob:, and https://cdn.shopify.com in imgSrc. Add third-party hosts
  // only when the matching integration is enabled.
  const csp = createContentSecurityPolicy({
    shop: {
      storeDomain: shouldUseMockShop(env) ? getMockShopDomain(env) : getStoreDomain(env),
      checkoutDomain: env.PUBLIC_CHECKOUT_DOMAIN,
    },
    directives: {
      // First-party measurement + marketing origins the storefront loads
      // from app/root.tsx (see the GTM and Meta Pixel blocks there).
      // Without these, the browser refused to load gtm.js / fbevents.js
      // at all — the loaders were inline (nonce-approved) but the
      // external scripts, their beacons, and the GTM noscript iframe
      // fell outside the default policy, so no page views reached GA4
      // or the Meta dataset from the Hydrogen storefront.
      scriptSrc: [
        "'self'",
        'https://cdn.shopify.com',
        'https://www.googletagmanager.com',
        'https://connect.facebook.net',
        // Klaviyo onsite + Reviews widgets.
        'https://static.klaviyo.com',
        'https://a.klaviyo.com',
      ],
      connectSrc: [
        // Shopify Inbox chat services (see app/components/ShopifyInbox.tsx).
        'https://*.shopifysvc.com',
        // GA4 collection + Google Ads signals fired through GTM.
        'https://www.google-analytics.com',
        'https://*.google-analytics.com',
        'https://www.googletagmanager.com',
        'https://www.google.com',
        // Meta Pixel event posts.
        'https://connect.facebook.net',
        'https://www.facebook.com',
        // Footer email capture POSTs to the Klaviyo client API
        // (see app/components/KlaviyoSignup.tsx); onsite beacons go to
        // the Klaviyo static host.
        'https://a.klaviyo.com',
        'https://static.klaviyo.com',
      ],
      frameSrc: [
        // Shopify Inbox chat renders its conversation UI in an iframe
        // served from Shopify's chat services.
        'https://*.shopifysvc.com',
        // GTM noscript fallback iframe (app/root.tsx).
        'https://www.googletagmanager.com',
      ],
      imgSrc: [
        "'self'",
        'data:',
        'blob:',
        'https://cdn.shopify.com',
        // Meta Pixel noscript fallback beacon (app/root.tsx).
        'https://www.facebook.com',
        // GA4 / Google Ads tracking pixels loaded as images by tags.
        'https://www.google-analytics.com',
        'https://www.google.com',
        'https://www.googletagmanager.com',
        // Klaviyo review media CDN.
        'https://d3k81ch9hvuctc.cloudfront.net',
      ],
    },
  });

  const body = await renderToReadableStream(
    <NonceProvider value={csp.nonce}>
      <ServerRouter context={reactRouterContext} url={request.url} nonce={csp.nonce} />
    </NonceProvider>,
    {
      nonce: csp.nonce,
      signal: request.signal,
      onError(error) {
        console.error(error);
        responseStatusCode = 500;
      },
    },
  );

  if (isbot(request.headers.get('user-agent'))) {
    await body.allReady;
  }

  responseHeaders.set('Content-Type', 'text/html');
  csp.applyResponseHeaders(responseHeaders);

  return new Response(body, {
    headers: responseHeaders,
    status: responseStatusCode,
  });
}
