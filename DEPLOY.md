# Production deployment — Building Dreams

**Last verified:** 2026-12-24  
**Production application:** Vercel project `building-dreams-combined`  
**Production domains:** `https://buildingdreams.life`, `https://www.buildingdreams.life`  
**Only application tree:** `combined/`

This document records observed hosting state. It does not authorize a merge, deployment, DNS change, environment-variable change, paid-plan change, or rollback.

## Production source

The connected Vercel account reports:

| Setting | Observed value |
|---|---|
| Project | `building-dreams-combined` |
| Git repository | `ALLWAYZx1/04-building-dreams-hydrogen-combined` |
| Production branch | `main` |
| Latest deployment | READY |
| Deployment commit | `db3ce0191a2d21ff0d2ac37f75322927cb119017` |
| Current repository main | `ffe0e97e6ed2b380dcd3df8e13724205995f9780` |
| Main commits ahead of deployment | 2 |
| Custom domains | `buildingdreams.life`, `www.buildingdreams.life` |
| Custom-domain sign-in gate | Exempt from Vercel SSO protection |

A signed-out public fetch returned the Building Dreams homepage from `https://buildingdreams.life`. The fetch service did not expose the successful HTTP status code; do not claim a numeric status without a direct response receipt.

**Deployment freshness:** the current production deployment is two commits behind main. Do not describe the latest main commit as live.

## Required production environment

The Vercel project currently reports **zero environment variables**.

The combined chat route reads `PERPLEXITY_API_KEY` from the server environment. Without it, `/api/chat` returns HTTP 503 with the human-help fallback. The public homepage currently says the PREZZURE companion is live to try, so this is a production functionality gap.

- Required owner action if chat should be live: provision `PERPLEXITY_API_KEY` directly in the Vercel production environment.
- `PERPLEXITY_MODEL` is optional; the app has a default.
- Never copy or display a credential from another host. Never paste secrets into chat, source, or PRs.

The Render service has a `PERPLEXITY_API_KEY` variable name, but its public origin returns 404. That does not prove the Vercel production project has the key.

## Render: stale mirror, not production

The connected Render service is configured with repository `ALLWAYZx1/04-building-dreams-hydrogen-combined`, branch `main`, root directory `combined`, and a free plan. Its recorded live deployment is commit `59795f935a80cc758f8953dea0a599187a236269`, seven commits behind current main.

Signed-out fetch of `https://building-dreams-tof4.onrender.com` returned **HTTP 404**. No custom domain is attached to this Render service. It is not a verified production route or rollback target.

Do not add keep-alive traffic, change plans, redeploy, or delete the service as part of this audit.

## Railway: legacy services, not rollback

The `serene-comfort` Railway project contains:

- `building-dreams-hydrogen-combined`: offline; latest deployment failed.
- `public-html-page`: generic placeholder service; offline.
- Neither service has a custom domain, configured variables, or an attached volume.

The Railway environment reports three services offline, zero volumes, and one service with twelve warnings. Do not describe Railway as production or a verified rollback target.

## Build and release gates

GitHub Actions runs from `combined/` with Node 24:

```sh
npm ci
npm run typecheck
npm run build
npm test
```

Latest main CI: install, typecheck, and Hydrogen build passed; production adapter tests were 33/34. The sole failure was a stale test selector expecting `bd-hero-city` while the current route renders `bd-hero`. Draft PR #89 changes only that test assertion. It does not change the hero or any visual asset.

Draft PR #90 removes the obsolete root Oxygen deployment workflow. The historical root scaffold is not the Building Dreams application.

## Application and people-protection boundaries

- Make application changes inside `combined/` only.
- PREZZURE AI is the optional companion technology under Building Dreams.
- The companion is not medical, legal, therapeutic, emergency, or crisis care.
- For a mental-health crisis, surface **988 first** (call or text). For immediate danger or an urgent medical emergency, call **911**.
- Essential services never depend on AI, sign-in, personal-data disclosure, or use of this website.
- Building Dreams is not incorporated, has no established funding, and its physical center is not open. Do not imply a donation channel, established partnership, or service availability.

## Owner-only actions

ALLWAYZ retains approval for merges, production releases, environment variables, DNS, hosting changes, paid plans, and destructive archive operations. Engineering changes remain draft PRs until reviewed and approved.
