import type {Route} from './+types/sitemap.$type.$page[.xml]';
import {storefrontClientContext} from '~/lib/storefront';
import {getSitemapResponse, SITEMAP_TYPES, type SitemapType} from '~/lib/sitemap';

export async function loader({params, context, request}: Route.LoaderArgs) {
  const type = params.type as SitemapType;
  if (!SITEMAP_TYPES.includes(type)) {
    return new Response('Not found', {status: 404});
  }

  const storefrontClient = context.get(storefrontClientContext);
  const response = await getSitemapResponse(
    storefrontClient,
    request,
    type,
    Number(params.page),
  );

  if (response.status === 200) {
    response.headers.set('Cache-Control', `max-age=${60 * 60 * 24}`);
  }

  return response;
}
