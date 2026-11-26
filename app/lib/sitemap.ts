import {gql, type StorefrontClient} from '@shopify/hydrogen';

/**
 * Sitemap generation for Hydrogen 2026.10, which removed the classic
 * `getSitemap` / `getSitemapIndex` helpers. This is a local rebuild on
 * the same Storefront API `sitemap` field the classic helpers used:
 * the index reads each type's `pagesCount`, and each sitemap file reads
 * one `resources(page:)` page of {handle, updatedAt} items. URL shapes
 * match the classic template's getLink: article handles arrive from
 * the API as `blogHandle/articleHandle`, so articles and blogs share
 * the /blogs/ prefix. The classic helper's locale alternates are
 * dropped: this app's 2026.10 i18n serves a single locale with no path
 * prefix. Metaobjects are omitted — the app has no metaobject routes.
 */

export const SITEMAP_TYPES = [
  'products',
  'collections',
  'pages',
  'blogs',
  'articles',
] as const;
export type SitemapType = (typeof SITEMAP_TYPES)[number];

const SITEMAP_TYPE_ENUM: Record<
  SitemapType,
  'PRODUCT' | 'COLLECTION' | 'PAGE' | 'BLOG' | 'ARTICLE'
> = {
  products: 'PRODUCT',
  collections: 'COLLECTION',
  pages: 'PAGE',
  blogs: 'BLOG',
  articles: 'ARTICLE',
};

const SITEMAP_INDEX_QUERY = gql(`
  query SitemapIndex {
    products: sitemap(type: PRODUCT) {
      pagesCount {
        count
      }
    }
    collections: sitemap(type: COLLECTION) {
      pagesCount {
        count
      }
    }
    pages: sitemap(type: PAGE) {
      pagesCount {
        count
      }
    }
    blogs: sitemap(type: BLOG) {
      pagesCount {
        count
      }
    }
    articles: sitemap(type: ARTICLE) {
      pagesCount {
        count
      }
    }
  }
`);

const SITEMAP_PAGE_QUERY = gql(`
  query SitemapPage($page: Int!, $type: SitemapType!) {
    sitemap(type: $type) {
      resources(page: $page) {
        items {
          handle
          updatedAt
        }
      }
    }
  }
`);

function resourceUrl(baseUrl: string, type: SitemapType, handle: string) {
  switch (type) {
    case 'products':
      return `${baseUrl}/products/${handle}`;
    case 'collections':
      return `${baseUrl}/collections/${handle}`;
    case 'pages':
      return `${baseUrl}/pages/${handle}`;
    case 'blogs':
    case 'articles':
      return `${baseUrl}/blogs/${handle}`;
  }
}

export async function getSitemapIndexResponse(
  storefront: StorefrontClient,
  request: Request,
): Promise<Response> {
  const {data} = await storefront.graphql(SITEMAP_INDEX_QUERY);
  if (!data) {
    return new Response('Not found', {status: 404});
  }
  const baseUrl = new URL(request.url).origin;

  const sitemaps = SITEMAP_TYPES.flatMap((type) => {
    const pages = data[type]?.pagesCount?.count ?? 0;
    return Array.from(
      {length: pages},
      (_, index) =>
        `  <sitemap>\n    <loc>${baseUrl}/sitemap/${type}/${index + 1}.xml</loc>\n  </sitemap>`,
    );
  });

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemaps.join('\n')}\n</sitemapindex>`;

  return new Response(body, {
    headers: {'Content-Type': 'application/xml'},
  });
}

export async function getSitemapResponse(
  storefront: StorefrontClient,
  request: Request,
  type: SitemapType,
  page: number,
): Promise<Response> {
  if (!Number.isInteger(page) || page < 1) {
    return new Response('Not found', {status: 404});
  }
  const baseUrl = new URL(request.url).origin;

  const {data} = await storefront.graphql(SITEMAP_PAGE_QUERY, {
    variables: {page, type: SITEMAP_TYPE_ENUM[type]},
  });
  const items = data?.sitemap?.resources?.items ?? [];

  const urls =
    items.length > 0
      ? items.map(
          (item) =>
            `  <url>\n    <loc>${resourceUrl(baseUrl, type, item.handle)}</loc>\n    <lastmod>${item.updatedAt}</lastmod>\n    <changefreq>weekly</changefreq>\n  </url>`,
        )
      : [`  <url>\n    <loc>${baseUrl}/</loc>\n  </url>`];

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>`;

  return new Response(body, {
    headers: {'Content-Type': 'application/xml'},
  });
}
