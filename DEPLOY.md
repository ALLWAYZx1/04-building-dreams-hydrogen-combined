# Production deployment — Building Dreams

**Audit date:** 2026-12-27  
**Canonical production host:** `https://buildingdreams.life`  
**Application source:** `combined/`  
**Intended deploy target:** Vercel Git integration only

This document records account and repository evidence from the 2026-12-27 audit. It does not authorize a merge, deployment, DNS change, environment-variable change, paid-plan change, or deletion.

## Vercel production project

| Setting | Observed state |
|---|---|
| Project | `building-dreams-combined` |
| Project ID | `prj_QcOLMMolSShrSeqNdPtpZ0AW7OZK` |
| Git repository | `ALLWAYZx1/04-building-dreams-hydrogen-combined` |
| Git link | Connected |
| Production branch | `main` in production deployment metadata |
| Application source directory | `combined/` |
| Vercel Root Directory | Verified as `combined/` from production build logs: entrypoint `.` ran package `building-dreams-combined@0.1.0` |
| Build configuration in `combined/vercel.json` | `npm run build`, output `dist/client`, Node handler rewrite |
| Environment variable names | None returned for this Vercel project |
| Latest successful production deployment | READY, deployment `dpl_HQqcqGTZyFKKJq3VccTMcXxfx1xz` |
| Deployment source | `cli` (not a Git-triggered deployment) |
| Deployment commit | `db3ce0191a2d21ff0d2ac37f75322927cb119017` (merge PR #88) |
| Deployment created | 2026-12-23 22:41:57 UTC |
| Deployment URL | `https://building-dreams-combined-a880hmexu-prezzure.vercel.app` |

The repository's current `main` head is `4a711041945b656432868c6b4b7798836b2d7f0e` (merge PR #96, 2026-12-27 10:12:09 UTC). No later Vercel production deployment appeared in the deployment history returned during this audit.

**Automatic Git deployment status: NOT VERIFIED.** The Git link is present, but the latest production deployment was created from the CLI rather than by a Git event. The current production branch setting, automatic deployment toggle, webhook delivery, ignored-build-step configuration, and commit-author eligibility were not exposed by the available project response. Do not assume the billing pause is the sole cause. Inspect Vercel Project Settings → Git and the Vercel/GitHub Activity Log before reconnecting or changing anything. A new Git-sourced production deployment and live URL check are required to close this gap.

## Domains and sitemap

Vercel reports both custom domains as verified:

- `buildingdreams.life` — production domain.
- `www.buildingdreams.life` — redirects to `buildingdreams.life` with HTTP 308.

The sitemap and robots route must therefore use the apex canonical host. They now both use `https://buildingdreams.life`. This corrects the previous sitemap/robots references to the `www` host, which redirected away from the canonical domain.

The domain records confirm Vercel configuration and verification; they do not by themselves prove that the current live site returns HTTP 200 or that each asset is available.

## Legacy Render service — cut candidate

Render still contains a second service for this repository:

| Setting | Observed state |
|---|---|
| Service | `04-building-dreams-hydrogen-combined` |
| Service ID | `srv-dbv3bklg1s2s73e2dhlg` |
| Repository | `ALLWAYZx1/04-building-dreams-hydrogen-combined` |
| Branch | `main` |
| Root directory | `combined` |
| Auto-deploy | Enabled; trigger `checksPass` |
| Plan | Free |
| Status | Suspended |
| Suspender | Billing |
| Last successful Render deployment | 2026-12-20 23:59:51 UTC |
| Last successful Render commit | `59795f935a80cc758f8953dea0a599187a236269` (PR #85) |

Render is not the authorized Building Dreams production target. Its Git connection and auto-deploy configuration are redundant. Mark it as a cut candidate; do not delete, resume, redeploy, or modify it without ALLWAYZ approval.

## Build and verification

Run from `combined/` with Node 24:

```sh
npm ci
npm run typecheck
npm run build
npm test
```

A successful build does not prove that production is serving the new release. After an owner-approved merge and Vercel deployment, verify the deployment commit, homepage, `/sitemap.xml`, `/robots.txt`, `/prezzure-ai`, and the image requests from the public site.

## Release and people-protection boundaries

- Vercel Git is the only authorized production deploy door for Building Dreams.
- Do not dispatch the root-level We Rise Above Oxygen workflow for this project.
- Do not use the suspended Render service as production or as a verified rollback.
- ALLWAYZ approves merges, deployments, DNS changes, environment variables, plan changes, and destructive operations.
- Never commit secrets or copy secret values into repository documentation.
- Building Dreams is not incorporated, has no established funding, and the physical center is not open.
- PREZZURE AI is an optional companion, not crisis care or a professional service.
- For a mental-health crisis, surface **988 first** (call or text). For immediate danger or an urgent medical emergency, call **911**.
- Essential help must never depend on AI, sign-in, or personal-data disclosure.
