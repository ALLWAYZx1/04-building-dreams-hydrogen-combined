import type {Route} from './+types/[sitemap.xml]';
import {storefrontClientContext} from '~/lib/storefront';
import {getSitemapIndexResponse} from '~/lib/sitemap';

export async function loader({request, context}: Route.LoaderArgs) {
  const storefrontClient = context.get(storefrontClientContext);
  const response = await getSitemapIndexResponse(storefrontClient, request);

  response.headers.set('Cache-Control', `max-age=${60 * 60 * 24}`);

  return response;
}
