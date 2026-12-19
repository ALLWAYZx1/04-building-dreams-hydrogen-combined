# Building Dreams

The production Hydrogen application lives in this directory. The repository-root Hydrogen scaffold is historical and is **not** the Building Dreams application.

Start with the repository map: [../BUILDING-DREAMS.md](../BUILDING-DREAMS.md). Deployment and platform receipts live in [../DEPLOY.md](../DEPLOY.md).

## Production host

- **Application host:** Render service `building-dreams`
- **Render origin:** https://building-dreams-tof4.onrender.com
- **Public canonical host:** https://www.buildingdreams.life
- **Repository branch:** `main`
- **Render root directory:** `combined/`
- **Build:** `npm install && npm run build`
- **Start:** `npm run start`
- **Node:** 24.x
- **Current plan:** Render Free; services on this plan can sleep after 15 minutes idle and take about a minute to wake. See [../DEPLOY.md](../DEPLOY.md).

Railway still contains a legacy Building Dreams service, but its latest deployment failed and it is not a verified rollback target. Do not treat Railway as the active application host. Do not change either host or DNS from this README.

## Routes

- `/` — Building Dreams public homepage and five pillars.
- `/prezzure-ai` — optional PREZZURE AI companion under Building Dreams.
- `/prezzure` — permanent redirect to `/prezzure-ai`.
- `/api/chat` — server-side companion endpoint.
- `/robots.txt` and `/sitemap.xml` — crawler routes.

## Doctrine

- Pillars: **RESTORE · FUEL · BUILD · CONNECT · GROW**.
- Essential help never depends on AI, an account, or personal-data disclosure.
- PREZZURE is a companion under Building Dreams, never the parent or a gate to services.
- For a mental-health crisis, surface **988 first** (call or text). For immediate danger or urgent medical emergencies, call **911**.
- The global layout displays 911, 988, Text 988, and the human contact route on every app route.
- No immigration-status collection. The chat rejects immigration, visa, and documentation details before provider forwarding.
- Building Dreams is **not incorporated**, has **no established funding**, and the physical center is **not open**. No donations, service availability, partnerships, or outcomes may be invented or implied.

## Companion configuration

- `PERPLEXITY_API_KEY` is read only on the server (Perplexity Agent API, no web-search tools).
- `PERPLEXITY_MODEL` is optional and defaults to `perplexity/glm-5.3-flash`.
- Without a provider key or when the provider is unavailable, the endpoint returns an honest unavailable response and human-help options. It does not fabricate a reply.
- Chat is not a participant-record system. Conversation state is not persisted by Building Dreams.
- Do not describe PREZZURE as a crisis service or imply that the human contact email is monitored for crisis response.

## Local development and checks

Use Node 24 from this directory:

```sh
npm ci
npm run dev
npm run typecheck
npm run build
npm test
```

The Node server listens on `process.env.PORT` and defaults to `3000` for local use. Render supplies the runtime port.

The GitHub Actions workflow runs install, typecheck, build, and tests against `combined/`. A green build is not proof of production rendering. After an owner-approved release, verify the Render deployment and live routes.

## Change boundaries

- Make Building Dreams application changes inside `combined/`.
- Repository-level canon and operating instructions live in the root [BUILDING-DREAMS.md](../BUILDING-DREAMS.md), [AGENTS.md](../AGENTS.md), and `docs/`.
- Never deploy or copy from the historical root storefront scaffold.
- Merges to `main` auto-deploy to Render and require ALLWAYZ's approval.
