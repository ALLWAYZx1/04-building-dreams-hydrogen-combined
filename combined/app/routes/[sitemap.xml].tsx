/**
 * Static sitemap for the mission site served from combined/.
 * The homepage canonical uses the apex production host, so sitemap URLs
 * must use that same origin.
 *
 * Not listed, deliberately:
 * - /prezzure — a 308 redirect to /prezzure-ai, not a page.
 * - /api/chat — an API endpoint, not a page.
 */

const CANONICAL_ORIGIN = "https://buildingdreams.life";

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
