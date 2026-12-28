# Production deployment — Building Dreams

**Audit date:** 2026-12-27 PT  
**Authorized production deploy door:** Vercel  
**Application source root:** `combined/`

This document records the deployment evidence available during the audit. It does not authorize a merge, production deployment, DNS change, environment-variable change, paid-plan change, rollback, or project deletion.

## Current Vercel project

| Setting | Evidence |
|---|---|
| Team | PREZZURE |
| Project | `building-dreams-combined` |
| Source repository | `ALLWAYZx1/04-building-dreams-hydrogen-combined` (Git link appears in the connected project inventory) |
| Production deployment branch | Deployment metadata records `main`; saved project setting not independently exposed |
| Latest recorded production deployment | READY |
| Deployed commit | `db3ce0191a2d21ff0d2ac37f75322927cb119017` (PR #88) |
| Deployment created | 2026-12-27 18:48 PT |
| Deployment URL | `building-dreams-combined-gujikwafc-prezzure.vercel.app` |
| Custom domains listed | `buildingdreams.life`, `www.buildingdreams.life` |
| Framework reported by project details | Not selected |
| Node version reported | 24.x |

The Vercel deployment record proves that PR #88's merge commit reached a READY production deployment. It does **not** prove that the later PR #87 merge reached production or that every public route and asset works.

## Confirmed merge-to-production gap

- PR #88 merged as `db3ce019` and appears in the READY production deployment.
- PR #87 was based on that commit and merged afterward as `ffe0e97`.
- The latest recorded production deployment remains `db3ce019`, not `ffe0e97`.

Therefore, PR #87 is merged to main but is not present in the latest recorded production deployment. This is the concrete reason the asset-reference correction can be missing from the live site.

## Vercel settings still requiring owner-side verification

The connected project-details response did not expose the saved Root Directory, Git production branch setting, or auto-deploy toggle.

Expected configuration to verify in the existing canonical project:

- Root Directory: `combined`
- Production Branch: `main`
- Git auto-deploy on production-branch pushes: enabled
- Build command: `npm run build`
- Output directory: `dist/client`

The Vercel configuration file is `combined/vercel.json`. It defines the build command, client output directory, server handler inclusion, and application rewrite. Do not create another Vercel project to work around these settings.

A Git link is present in the project inventory, but the production-branch and auto-deploy controls must be read directly before they can be called verified. After any owner-approved setting correction, verify the next main commit appears in a READY production deployment.

## Canonical URL consistency

The homepage metadata in `combined/app/routes/_index.tsx` uses the apex host:

- `https://buildingdreams.life/`

The sitemap route previously used the www host. This draft aligns the sitemap with the homepage's existing apex canonical. No DNS or domain assignment is changed here.

## Missing original brand binaries

The current `combined/public/` directory contains only:

- `favicon.svg`
- `offline.html`
- `sw.js`

The original hero-city, hero-logo, header-logo, and 512px favicon binaries are not present in that directory. PR #87 removes the broken hero-image references and points the header/favicon at the existing SVG mark. This draft does not fabricate replacement art or claim the original binaries have been restored.

The aliases in `combined/static-assets.mjs` belong to the legacy Node static-asset path; the Vercel rewrite uses `combined/api/handler.js`. Do not assume the legacy alias code repairs Vercel asset requests.

## Legacy hosting references

Render and Railway are historical investigation records, not authorized Building Dreams production deploy doors. The stale Render origin and Render free-plan cold-start guidance are not current production instructions. Do not redeploy, reconnect, delete, or change either legacy service as part of this work.

The root-level Oxygen workflow is a separate, manual, confirm-gated workflow for the historical storefront scaffold. It is not an authorized Building Dreams deploy door and must not be dispatched.

## Environment variable handling

Only variable names may appear in audit records. Never print, copy, or commit values. The production variable-name inventory must be checked in Vercel directly; this document intentionally does not infer missing variables from application source.

## Release and verification rules

1. ALLWAYZ approves merges and production deployments.
2. A successful CI build or READY Vercel deployment does not prove the public site is correct.
3. After an owner-approved release, verify the apex homepage, `/prezzure-ai`, `/robots.txt`, `/sitemap.xml`, and the global 911/988/human-help strip.
4. Compare the production deployment commit with the current `main` head.
5. Do not claim GREEN until the live URL and expected assets/routes have been checked.

Run application checks from `combined/` with Node 24:

```sh
npm ci
npm run typecheck
npm run build
npm test
```

## Companion and people-protection boundaries

- PREZZURE AI is the optional companion technology **under Building Dreams**.
- The companion is not medical, legal, therapeutic, emergency, or crisis care.
- For a mental-health crisis, surface **988 first** (call or text). For immediate danger or an urgent medical emergency, call **911**.
- Essential services must never depend on AI, sign-in, personal-data disclosure, or use of this website.
- The current public contact email is a visible contact route, not proof of a staffed or monitored crisis-response service.
- Do not imply that Building Dreams is incorporated, funded, operating a physical center, or accepting donations. It is not incorporated, has no established funding, and the center is not open.
