/**
 * Ported from the root app's `app/routes/[sitemap.xml].tsx` and adapted for
 * the mission site served from `combined/`.
 *
 * The root implementation builds a sitemap index from the Shopify
 * Storefront API (products, collections, pages via ~/lib/sitemap). None of
 * that exists on this site, and the mission site must not advertise
 * storefront URLs. This tree's public pages are exactly two — the homepage
 * and the PREZZURE AI companion page — so this route serves a static
 * sitemap for those URLs on the canonical production domain.
 *
 * Not listed, deliberately:
 * - /prezzure — a 308 redirect to /prezzure-ai, not a page.
 * - /api/chat — an API endpoint, not a page.
 */

const CANONICAL_ORIGIN = "https://www.buildingdreams.life";

const PUBLIC_URLS: Array<{path: string; priority: string}> = [
  {path: "/", priority: "1.0"},
  {path: "/prezzure-ai", priority: "0.8"},
];

export function loader() {
  const urls = PUBLIC_URLS.map(
    ({path, priority}) => `  <url>
    <loc>${CANONICAL_ORIGIN}${path}</loc>
    <priority>${priority}</priority>
  </url>`,
  ).join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": `max-age=${60 * 60 * 24}`,
    },
  });
}
