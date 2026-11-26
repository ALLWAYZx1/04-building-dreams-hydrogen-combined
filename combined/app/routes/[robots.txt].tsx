/**
 * Ported from the root app's `app/routes/[robots.txt].tsx` and adapted for
 * the mission site served from `combined/`:
 *
 * - Old-stack conventions (React Router 7.18.5): no `+types` imports and no
 *   generated route types — this tree's routes use plain exports, matching
 *   `routes/api.chat.ts` and `routes/prezzure.tsx`.
 * - The root file's disallow rules target a storefront (/cart, /account,
 *   /collections, /blogs, /policies, /search, /checkout). None of those
 *   paths exist on this site. The only non-page path here is the companion
 *   API, so the rule set disallows /api/ and nothing else.
 * - The Sitemap line always points at the canonical production domain
 *   (https://www.buildingdreams.life/sitemap.xml) and is emitted once,
 *   outside any user-agent group, as the robots.txt spec intends.
 */

const CANONICAL_ORIGIN = "https://www.buildingdreams.life";

export function loader() {
  const body = robotsTxtData();

  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain",
      "Cache-Control": `max-age=${60 * 60 * 24}`,
    },
  });
}

function robotsTxtData() {
  return `
User-agent: *
${generalDisallowRules()}

# Google adsbot ignores robots.txt unless specifically named!
User-agent: adsbot-google
Disallow: /api/

User-agent: Nutch
Disallow: /

User-agent: AhrefsBot
Crawl-delay: 10
${generalDisallowRules()}

User-agent: AhrefsSiteAudit
Crawl-delay: 10
${generalDisallowRules()}

User-agent: MJ12bot
Crawl-Delay: 10

User-agent: Pinterest
Crawl-delay: 1

Sitemap: ${CANONICAL_ORIGIN}/sitemap.xml
`.trim();
}

function generalDisallowRules() {
  return `Disallow: /api/`;
}
