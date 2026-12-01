import {handleShopifyRedirects, handleShopifyRoutes} from '@shopify/hydrogen';
import {ShopifyScripts} from '@shopify/hydrogen/react';
import {
  Outlet,
  useRouteError,
  isRouteErrorResponse,
  type ShouldRevalidateFunction,
  Links,
  Meta,
  Scripts,
  ScrollRestoration,
  useNavigate,
  useRouteLoaderData,
} from 'react-router';
import type {Route} from './+types/root';
import favicon from '~/assets/favicon.svg';
import {FOOTER_QUERY, HEADER_QUERY} from '~/lib/fragments';
import resetStyles from '~/styles/reset.css?url';
import appStyles from '~/styles/app.css?url';
import flipStyles from '~/styles/flip.css?url';
import {ShopifyInbox} from './components/ShopifyInbox';
import {PageLayout} from './components/PageLayout';
import {
  CartAnalyticsTracker,
  PageViewedTracker,
} from '~/components/AnalyticsTrackers';
import {CartProvider} from '~/lib/cart';
import type {loader as cartLoader} from './routes/cart';
import {cartHandlers} from '~/lib/cart-handlers';
import {useNonce} from '~/lib/csp';
import {
  createRequestCustomerAccount,
  customerAccountContext,
} from '~/lib/customer-account';
import {envContext} from '~/lib/env';
import {predictiveSearchHandlers} from '~/lib/predictive-search-handlers';
import {routeTemplates} from '~/lib/route-templates';
import {toRoutedRequest} from '~/lib/routed-request';
import {createEphemeralSessionManager} from '~/lib/session';
import {analyticsConsent, getStoreDomain, resolveShopIdentity} from '~/lib/shop';
import {
  createRequestStorefrontClient,
  storefrontClientContext,
} from '~/lib/storefront';
import {cacheContext, waitUntilContext} from '~/lib/worker-context';

export type RootLoader = typeof loader;

export const middleware: Route.MiddlewareFunction[] = [
  async ({context, request: rawRequest, url}, next) => {
    const request = toRoutedRequest(rawRequest, url);
    const env = context.get(envContext);
    const storefrontClient = createRequestStorefrontClient(
      request,
      env,
      context.get(cacheContext),
      context.get(waitUntilContext),
    );
    const requestContext = storefrontClient.requestContext;
    const customerAccount = await createRequestCustomerAccount(
      request,
      env,
      requestContext,
    );
    const sessionManager =
      customerAccount?.customerAccount.sessionManager ??
      createEphemeralSessionManager(request);

    const shopifyRoute = handleShopifyRoutes({
      request,
      requestContext,
      sessionManager,
      storefrontClient,
      routeTemplates,
      handlers: customerAccount
        ? [cartHandlers, predictiveSearchHandlers, customerAccount.handlers]
        : [cartHandlers, predictiveSearchHandlers],
    });

    if (shopifyRoute) return shopifyRoute;

    context.set(storefrontClientContext, storefrontClient);
    context.set(customerAccountContext, customerAccount?.customerAccount ?? null);

    const response = await next();
    const sessionHeaders = new Headers((await sessionManager.commit?.()) ?? undefined);
    for (const [name, value] of sessionHeaders) response.headers.append(name, value);
    if (response.status === 404) {
      const redirect = await handleShopifyRedirects({
        request,
        storefrontClient,
        routeTemplates,
      });

      if (redirect) return redirect;
    }

    requestContext.applyResponseHeaders(response.headers);
    return response;
  },
];

/**
 * This is important to avoid re-fetching root queries on sub-navigations
 */
export const shouldRevalidate: ShouldRevalidateFunction = ({
  formMethod,
  currentUrl,
  nextUrl,
}) => {
  // revalidate when a mutation is performed e.g add to cart, login...
  if (formMethod && formMethod !== 'GET') return true;

  // revalidate when manually revalidating via useRevalidator
  if (currentUrl.toString() === nextUrl.toString()) return true;

  // Defaulting to no revalidation for root loader data to improve performance.
  // When using this feature, you risk your UI getting out of sync with your server.
  // Use with caution. If you are uncomfortable with this optimization, update the
  // line below to `return defaultShouldRevalidate` instead.
  // For more details see: https://remix.run/docs/en/main/route/should-revalidate
  return false;
};

/**
 * The main and reset stylesheets are added in the Layout component
 * to prevent a bug in development HMR updates.
 *
 * It avoids the "failed to execute 'insertBefore' on 'Node'" error
 * that occurs after editing and navigating to another page.
 *
 * It's a temporary fix until React Router ships a fix.
 * https://github.com/remix-run/remix/issues/9242
 */
export function links() {
  return [
    {
      rel: 'preconnect',
      href: 'https://cdn.shopify.com',
    },
    {
      rel: 'preconnect',
      href: 'https://shop.app',
    },
    {rel: 'icon', type: 'image/svg+xml', href: favicon},
  ];
}

export async function loader({context}: Route.LoaderArgs) {
    // Start fetching non-critical data without blocking time to first byte
    const deferredData = loadDeferredData({context});

    // Await the critical data required to render initial state of the page
    const criticalData = await loadCriticalData({context});

    const env = context.get(envContext);
    const storefrontClient = context.get(storefrontClientContext);

    return {
      ...deferredData,
      ...criticalData,
      publicStoreDomain: getStoreDomain(env),
      shopIdentity: resolveShopIdentity(env, criticalData.header.shop.id),
      locale: storefrontClient.locale,
      currency: criticalData.header.localization.country.currency.isoCode,
    };
}

/**
 * Load data necessary for rendering content above the fold. This is the critical data
 * needed to render the page. If it's unavailable, the whole page should 400 or 500 error.
 */
async function loadCriticalData({context}: Pick<Route.LoaderArgs, 'context'>) {
  const storefrontClient = context.get(storefrontClientContext);

  const headerResult = await storefrontClient.graphql(HEADER_QUERY, {
    variables: {
      headerMenuHandle: 'main-menu', // Adjust to your header menu handle
    },
  });
  if (!headerResult.data) {
    throw new Error('Header data is unavailable.');
  }

  return {header: headerResult.data};
}

/**
 * Load data for rendering content below the fold. This data is deferred and will be
 * fetched after the initial page load. If it's unavailable, the whole page should 200 or 500 error.
 * Make sure to not throw any errors here, as it will cause the page to 500.
 */
function loadDeferredData({
  context,
}: Pick<Route.LoaderArgs, 'context'>) {
  const storefrontClient = context.get(storefrontClientContext);
  const customerAccount = context.get(customerAccountContext);

  // defer the footer query (below the fold)
  const footer = storefrontClient
    .graphql(FOOTER_QUERY, {
      variables: {
        footerMenuHandle: 'footer', // Adjust to your header menu handle
      },
    })
    .then((result) => result.data ?? null)
    .catch((error: Error) => {
      // Log query errors, but don't throw so the page can still render
      console.error(error);
      return null;
    });
  return {
    isLoggedIn: customerAccount
      ? customerAccount.session.isLoggedIn(
          customerAccount.sessionManager,
          customerAccount.requestContext,
        )
      : Promise.resolve(false),
    footer,
  };
}

export function Layout({children}: {children?: React.ReactNode}) {
  const nonce = useNonce();
  const navigate = useNavigate();
  // Absent when the root loader failed (error page only).
  const rootData = useRouteLoaderData<RootLoader>('root');

  return (
    <html lang={rootData ? `${rootData.locale.language.toLowerCase()}-${rootData.locale.country}` : 'en'}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />

        <link rel="stylesheet" href={resetStyles}></link>
        <link rel="stylesheet" href={appStyles}></link>
        <link rel="stylesheet" href={flipStyles}></link>
        {rootData ? (
          <ShopifyScripts
            nonce={nonce}
            i18n={{...rootData.locale, currency: rootData.currency}}
            shop={rootData.shopIdentity.scriptShop}
            analytics={{channel: rootData.shopIdentity.analyticsShop.channel}}
            shopifyAnalytics={rootData.shopIdentity.shopifyAnalytics}
            consent={analyticsConsent}
            navigate={navigate}
            routes={routeTemplates}
          />
        ) : null}
        <Meta />
        <Links />
      </head>
      <body>

        {children}
        <ShopifyInbox />
        <ScrollRestoration nonce={nonce} />
        <Scripts nonce={nonce} />
      </body>
    </html>
  );
}

export default function App() {
  const data = useRouteLoaderData<RootLoader>('root');
  // Only /cart reads the cart on the server, so other routes don't mark their
  // responses as personalized. Everywhere else the provider loads the cart
  // in the browser from /api/cart.
  const cartRoute = useRouteLoaderData<typeof cartLoader>('routes/cart');

  if (!data) {
    return <Outlet />;
  }

  return (
      <CartProvider initialData={cartRoute?.cartData}>
        <PageViewedTracker />
        <CartAnalyticsTracker />
        <PageLayout
          header={data.header}
          footer={data.footer}
          isLoggedIn={data.isLoggedIn}
          publicStoreDomain={data.publicStoreDomain}
        >
          <Outlet />
        </PageLayout>
      </CartProvider>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();
  let errorMessage = 'Unknown error';
  let errorStatus = 500;

  if (isRouteErrorResponse(error)) {
    errorMessage = error?.data?.message ?? error.data;
    errorStatus = error.status;
  } else if (error instanceof Error) {
    errorMessage = error.message;
  }

  if (errorStatus === 404) {
    return (
      <main className="daylight-page">
        <section className="daylight-hero" aria-labelledby="not-found-title">
          <p className="daylight-eyebrow">WE RISE ABOVE · NO FINAL FORM</p>
          <div className="daylight-astar" aria-hidden="true">✦</div>
          <h1 id="not-found-title">YOU DRIFTED.</h1>
          <p className="daylight-hero-copy">This page is in another phase.</p>
          <div className="daylight-actions">
            <a className="daylight-button" href="/">Back home</a>
            <a className="daylight-text-link" href="/collections/hoodies">Shop hoodies</a>
          </div>
        </section>
      </main>
    );
  }

  return (
    <div className="route-error">
      <h1>Oops</h1>
      <h2>{errorStatus}</h2>
      {errorMessage && (
        <fieldset>
          <pre>{errorMessage}</pre>
        </fieldset>
      )}
    </div>
  );
}
