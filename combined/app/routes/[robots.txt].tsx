/**
 * Robots policy for the mission site served from combined/.
 *
 * The root storefront's disallow rules target commerce paths that do not
 * exist on this site. The only non-page path here is the companion API,
 * so the rule set disallows /api/ and nothing else.
 *
 * The sitemap reference must use the same apex canonical origin as the
 * homepage metadata and the sitemap route.
 */

const CANONICAL_ORIGIN = "https://buildingdreams.life";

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
