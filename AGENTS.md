# Building Dreams repository instructions

Before changing anything, read **[BUILDING-DREAMS.md](BUILDING-DREAMS.md)**. It is the canonical repository map and doctrine. For deployment facts, read [DEPLOY.md](DEPLOY.md).

## Application boundary

- The only Building Dreams application tree is `combined/`.
- Make application source, route, style, runtime, and test changes inside `combined/` only.
- Root `README.md`, `AGENTS.md`, `BUILDING-DREAMS.md`, `DEPLOY.md`, and `docs/` are repository documentation. Do not mistake these allowed documentation files for permission to modify the historical root application.
- Never build or deploy the root-level Hydrogen storefront scaffold.
- Never copy code, tags, analytics, assets, configuration, or credentials from the root scaffold into `combined/`.
- The root scaffold contains We Rise Above tracking identifiers, including GTM `GTM-TW29LW4X` and Meta Pixel `2793791147688986`. These belong to another project.
- The legacy root Oxygen workflow is being removed in draft PR #90. Never dispatch it for Building Dreams.

## Doctrine and people protection

- Building Dreams is the parent program. PREZZURE AI is an optional companion technology **under Building Dreams**.
- Pillars are **RESTORE · FUEL · BUILD · CONNECT · GROW**.
- Essential services must never depend on AI, account creation, personal-data disclosure, goal completion, or progress.
- For a mental-health crisis, surface **988 first** (call or text). For immediate danger or an urgent medical emergency, call **911**.
- Keep the global crisis/help strip visible and accessible on every app route.
- PREZZURE is not medical, legal, therapeutic, emergency, or crisis care. Never imply that an email address is a staffed or monitored crisis-response service.
- Do not collect immigration status. Do not add participant records, memory, accounts, or sensitive-data flows without approved governance, consent, security, and retention design.
- Building Dreams is **not incorporated**, has **no established funding**, and its physical center is **not open**. Never claim an EIN, 501(c)(3), active pilot, donation capability, confirmed partners, service availability, location, hours, or impact that has not been verified.
- Never invent testimonials, outcomes, partner names, resource hours, or locations.

## Hosting and release

- The public production domain `buildingdreams.life` is assigned to Vercel project `building-dreams-combined`, connected to this repository.
- The latest Vercel production deployment is READY on `db3ce0191a2d21ff0d2ac37f75322927cb119017`; current main `ffe0e97e6ed2b380dcd3df8e13724205995f9780` is two commits ahead.
- The Render service origin returns HTTP 404 and is not a verified production or rollback route.
- Railway's remaining Building Dreams service is offline, has no variables or volumes, and is not a verified rollback.
- Vercel production environment currently has no variables. `combined/app/routes/api.chat.ts` requires server-only `PERPLEXITY_API_KEY`; without it, chat returns HTTP 503. ALLWAYZ must provision the key directly in Vercel if chat is intended to be live.
- A merge to `main` may affect the Vercel production project; review and approve every merge.
- ALLWAYZ owns merge, deploy, DNS, environment-variable, hosting-plan, workflow, and destructive archive decisions. Create draft PRs only; never merge, deploy, publish, or change account settings.

## Verification

Run checks from `combined/` with Node 24:

```sh
npm ci
npm run typecheck
npm run build
npm test
```

A passing build is not proof of live production behavior. Verify the served Render deployment and public routes after an owner-approved release. Record evidence; label anything not verified as unverified.
