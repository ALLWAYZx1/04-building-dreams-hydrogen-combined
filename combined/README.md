# Building Dreams

The production Hydrogen application lives in this directory. The repository-root Hydrogen scaffold is historical and is **not** the Building Dreams application.

Start with the repository map: [../BUILDING-DREAMS.md](../BUILDING-DREAMS.md). Deployment and platform receipts live in [../DEPLOY.md](../DEPLOY.md).

## Production host

- **Production host:** Vercel project `building-dreams-combined`
- **Public domains:** https://buildingdreams.life and https://www.buildingdreams.life
- **Repository branch:** `main`
- **Latest production deployment:** READY on commit `db3ce0191a2d21ff0d2ac37f75322927cb119017`
- **Current main:** `ffe0e97e6ed2b380dcd3df8e13724205995f9780` (two commits ahead of production).
- **Render mirror:** https://building-dreams-tof4.onrender.com returns HTTP 404; not a verified production or rollback route.

Railway still contains legacy offline services, not a verified rollback. See [../DEPLOY.md](../DEPLOY.md). Do not change hosting or DNS from this README.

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
- The Vercel production project currently has no environment variables. Without `PERPLEXITY_API_KEY`, the endpoint returns HTTP 503 with human-help options. The owner must provision the key directly in Vercel if chat is intended to be live.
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

The local Node server listens on `process.env.PORT` and defaults to `3000`. The current public production host is Vercel; the old Render origin returns HTTP 404.

The GitHub Actions workflow runs install, typecheck, build, and tests against `combined/`. A green build is not proof of production rendering. Verify the Vercel production deployment and live routes after an owner-approved release.

## Change boundaries

- Make Building Dreams application changes inside `combined/`.
- Repository-level canon and operating instructions live in the root [BUILDING-DREAMS.md](../BUILDING-DREAMS.md), [AGENTS.md](../AGENTS.md), and `docs/`.
- Never deploy or copy from the historical root storefront scaffold.
- Merges to `main` auto-deploy to Render and require ALLWAYZ's approval.
