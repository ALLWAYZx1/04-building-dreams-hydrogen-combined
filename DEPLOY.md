# Deployment — Building Dreams (Render)

_This file previously documented "We Rise Above Hydrogen on Vercel" — a
different project. It was rewritten on 2026-11-26 to describe how Building
Dreams actually deploys. The state below was verified in the 2026-11-26
discovery pass._

## What runs in production

- **Platform:** Render — service `building-dreams`, free plan, Oregon region.
- **Source:** this repo (`04-building-dreams-hydrogen-combined`), branch `main`.
- **Root directory:** `combined/` — Render builds and serves the mission app
  in `combined/`, NOT the repo root.
- **Build command:** `npm install && npm run build`
- **Start command:** `npm start`
- **Auto-deploy:** on — every merge to `main` triggers a production deploy
  of `combined/`.
- **Health check:** none configured on the service.

## Production URLs

- https://building-dreams-tof4.onrender.com
- https://www.buildingdreams.life (custom domain served by the Render service)
- The apex `buildingdreams.life` 301-redirects to the `www` host through the
  old Railway-side redirector (see "Railway" below).

## The other tree in this repo — read before deploying anything

The repo root is a separate fleet-stack Hydrogen *storefront* app (account /
cart / products routes). It is **not** what production serves.

- The GitHub Oxygen workflow in this repo is manual-only
  (`workflow_dispatch`, requires `confirm_production = yes` on `main`) and
  builds the **root** tree. Dispatching it would publish the storefront
  skeleton to Oxygen — it would not update the mission site.
- Any fix or feature meant for the live site must land in `combined/`.
  Work merged into the root tree is invisible in production — but it still
  triggers a Render rebuild of `combined/` via auto-deploy.

## Companion chat (OPENAI_API_KEY)

- The companion at `/prezzure-ai` talks to `POST /api/chat`, which requires
  `OPENAI_API_KEY` set in the Render service's **Environment** settings.
- The value is set by ALLWAYZ only. Never commit it, never put it in this
  repo, and never paste it into chat or docs.
- Without the key, the chat returns its designed crisis fallback (call or
  text 988, call 911 for immediate danger, human contact
  Buildingdreams@weriseabove.life). That fallback is the safety layer
  working as designed — it is not an outage of the crisis surface.

## Railway

- Railway is retained as a **rollback** until after 2026-12-11.
- The apex → www redirect currently runs on the Railway side. Do not retire
  Railway without moving the apex redirect first, or the apex domain breaks
  while `www` keeps working.

## Rules

- Merges to `main` are production deploys (auto-deploy is on). Treat them
  that way.
- Deploys, DNS changes, and environment-variable changes are ALLWAYZ's
  actions.
