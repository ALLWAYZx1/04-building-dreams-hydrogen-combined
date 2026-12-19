# Production deployment — Building Dreams

**Last verified:** 2026-12-18  
**Production application:** Render service `building-dreams`  
**Only application tree:** `combined/`

This document records the observed deployment state. It does not authorize a host migration, DNS change, environment-variable change, paid-plan change, deploy, or rollback.

## Active application host

The connected Render account reports the following configuration for service `building-dreams`:

| Setting | Observed value |
|---|---|
| Service ID | `srv-dbv3bklg1s2s73e2dhlg` |
| Repository | `ALLWAYZx1/04-building-dreams-hydrogen-combined` |
| Branch | `main` |
| Root directory | `combined` |
| Region | Oregon |
| Plan | Free |
| Build command | `npm install && npm run build` |
| Start command | `npm run start` |
| Auto-deploy | Enabled; configured to deploy after checks pass |
| Health-check path | Not configured |
| Service state | Not suspended |
| Latest observed deployment | Live; built from the December 14, 2026 main-branch commit |

The application origin is:

- `https://building-dreams-tof4.onrender.com`

The public canonical host is:

- `https://www.buildingdreams.life`

A live fetch on 2026-12-18 returned the Building Dreams homepage from both the Render origin and the `www` host. The apex `https://buildingdreams.life` redirected to `https://www.buildingdreams.life/`.

**DNS boundary:** the redirect behavior is verified, but the exact DNS/redirect provider for the apex is not established by the repository or the available Render service record. Do not state that Railway owns the redirect, infer DNS records, or change DNS without ALLWAYZ checking the registrar and provider dashboards.

## Railway: legacy service, not a verified rollback

The Railway account still contains a service named `building-dreams-hydrogen-combined` in project `serene-comfort`, production environment:

- It has only a Railway-generated service domain; no custom domain is attached.
- Its latest deployment is recorded as **FAILED** on 2026-11-09.
- The deployment diagnosis records a build-image failure.
- The service has no configured variables or attached volumes in the inspected environment.
- Its recent deployment history includes a removed deployment, not a current successful release.

This is not evidence of a working rollback target. Do not call it the production host or promise rollback capability.

The same Railway project contains a separate `public-html-page` service. Its inspected configuration serves a generic “It's live” page, has no custom domain, and is not the Building Dreams app or a verified apex redirector.

**Do not delete, redeploy, reconfigure, or otherwise modify either Railway service as part of this documentation work.** Their eventual disposition and any DNS dependency are owner decisions.

## Render free-plan cold-start behavior

The Render service is configured on the Free compute plan. Render's current documentation states that a free web service:

- spins down after 15 minutes without inbound HTTP traffic or inbound WebSocket messages;
- wakes when the next request arrives;
- takes about one minute to become available again;
- may show a loading interstitial while starting;
- has an ephemeral filesystem and may restart.

This is a hosting-plan behavior, not proof that the application is broken. A fast fetch only proves that the service answered at that moment; it does not prove that cold starts never occur.

### Cold-start operating plan

**Current $0 posture**

1. Keep the existing Render plan and service configuration unchanged.
2. Do not add scheduled pings, synthetic traffic, or a keep-alive worker. They consume free instance hours and are not a durable production-availability strategy.
3. For a scheduled demonstration, an authorized owner may open the canonical site a minute or two beforehand, wait for it to load, then check the homepage, `/prezzure-ai`, and the global 911/988/human-help strip.
4. If a visitor encounters the Render wake-up screen, allow the service to finish starting. Do not instruct visitors to repeatedly submit chat messages.
5. Record cold-start observations separately from application errors.

**Future reliability decision**

A paid Render instance does not spin down on idle according to Render's current documentation. Moving to a paid plan is an owner budget decision, not an engineering default. No plan change is included in this PR.

### Operational gaps

- No Render health-check path is configured.
- No verified uptime/latency alert is documented.
- No production cold-start measurement log is maintained.
- The app's Node server listens on `process.env.PORT` and falls back to port `3000` locally.

Do not add a health route or change the server as part of this documentation-only correction. Any implementation needs its own scoped change and tests.

## Application and release rules

- The production application is built from `combined/`, never the repository-root Hydrogen scaffold.
- Render auto-deploy is enabled for `main`. A merge to `main` is therefore a production-release event.
- ALLWAYZ approves merges, deployments, DNS changes, environment variables, and plan changes.
- The root-level Oxygen workflow is a separate, manual, confirm-gated workflow for the historical root scaffold. Never dispatch it for Building Dreams.
- Never commit secrets. The owner provisions any required production environment values directly in the hosting dashboard.

## Companion and people-protection boundaries

- PREZZURE AI is the optional companion technology **under Building Dreams**.
- The companion is not medical, legal, therapeutic, emergency, or crisis care.
- For a mental-health crisis, surface **988 first** (call or text). For immediate danger or an urgent medical emergency, call **911**.
- Essential services must never depend on AI, sign-in, personal-data disclosure, or use of this website.
- The current public contact email is a visible contact route, not proof of a staffed or monitored crisis-response service.
- Do not imply that Building Dreams is incorporated, funded, operating a physical center, or accepting donations. It is not incorporated, has no established funding, and the center is not open.

## Verification commands

Run from `combined/` with Node 24:

```sh
npm ci
npm run typecheck
npm run build
npm test
```

A successful build does not prove that production is serving the new release. After an owner-approved release, verify the Render deployment record and the live public routes separately.
