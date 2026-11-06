# Hydrogen Migration Preparation — Building Dreams

**Status:** PREPARATION ONLY  
**Target repository:** `ALLWAYZx1/Building-Dreams`  
**Target host:** Vercel  
**Production currently served by:** Existing Next.js project on `buildingdreams.life`  
**Authority:** ALLWAYZ owns merge, deploy, publish, and domain decisions.

## Non-negotiable release boundary

The existing Next.js deployment remains live and untouched until the Hydrogen build is verified on its intended Vercel target. This branch is a reviewable preparation record only. It does not change Vercel project settings, domains, DNS, deployment configuration, secrets, API integrations, or production traffic.

Building Dreams is the parent nonprofit. PREZZURE AI is its companion experience at `/prezzure` in the same codebase. Preserve this route boundary, but do **not** port the current `/prezzure/chat` messaging route or its prompts/UI messaging as part of the migration. Crisis handling gap A4 is absent and remains a launch blocker for any participant-facing companion experience. The public nonprofit site must remain usable without PREZZURE.

## Verified scaffold facts supplied by PREZZURE's source audit

- `@shopify/hydrogen 2026.4.8`, React `18.3.1` pinned, and React Router `7.18.5` pinned.
- Local `npm build` and typecheck reportedly pass.
- Routes `/` and `/prezzure` reportedly return HTTP 200 in the local test environment.
- `public/building-dreams-crest.png` is wired into the Golden City Crest band directly below the homepage hero. Preserve the asset and section exactly.
- Hydrogen storefront runtime returns 500 without its expected environment bindings. The scaffold intentionally uses labeled placeholders and has no connected Shopify store.
- `buildingdreams.life` currently serves the Next.js placeholder through Vercel project `building-dreams-m98f`.
- Exact scaffold environment inventory is recorded in `docs/HYDROGEN_ENV_INVENTORY.md`: `SESSION_SECRET`, `PUBLIC_STORE_DOMAIN`, `PUBLIC_STOREFRONT_API_TOKEN`, and `PUBLIC_STOREFRONT_ID`. The only Phase 1 application variable actively read by code is `SESSION_SECRET`; the three `PUBLIC_*` values are used to construct a storefront client that is never queried. `NODE_ENV` is the only `process.env` reference. Gemini/chat variables are commented Phase 2 only and are not used.

The source audit facts above are supplied by PREZZURE and recorded as the current source-of-truth inventory. The scaffold's full source tree is not yet imported into this GitHub repository, so file-level adapter API compatibility and asset-byte verification remain pending.

## Existing GitHub repository findings

The current `main` branch is a Next.js App Router application:
- `app/page.tsx` — public homepage.
- `app/prezzure/page.tsx` and `app/prezzure/chat/page.tsx` — current PREZZURE UI.
- `app/api/chat/route.ts` — existing Next.js chat API.
- `package.json` — floating `latest` dependency declarations; no lockfile appears in the tracked tree.
- Existing Next.js `.env.example` has Gemini/chat variables for that separate app. They are not active Hydrogen Phase 1 requirements.

Do not copy the current repository's floating dependency versions over the scaffold's pinned manifest. Do not upgrade React or React Router.

## Migration sequence

### Phase 0 — preserve and stage (this PR's scope)

1. Keep this preparation on a feature branch.
2. Capture the source scaffold's complete file tree, package manifest, lockfile, Vite config, Hydrogen server entry, route config, environment schema/example, and crest asset.
3. Confirm the source branch/commit or create a source archive before copying. Do not overwrite or delete the local source scaffold.
4. Keep the Next.js app and its Vercel production project untouched.
5. Do not copy the existing chat route or chat messaging into Hydrogen.

### Phase 1 — import as a reviewable candidate

1. Import the verified scaffold into a dedicated candidate path/branch with history/provenance noted. Prefer an isolated `hydrogen/` subdirectory during the first Vercel integration test so the current Next.js project root and its deployment settings are not silently reinterpreted.
2. Keep the pinned versions exactly:
   - `@shopify/hydrogen: 2026.4.8`
   - `react: 18.3.1`
   - `react-router: 7.18.5`
3. Preserve the Golden City Crest image byte-for-byte and retain its placement immediately below the homepage hero.
4. Preserve `/` and `/prezzure` route behavior, while leaving chat unavailable/not migrated until A4 is addressed and separately approved.
5. Ensure no real storefront credentials, session secrets, customer-account credentials, or production values enter Git.

### Phase 2 — Vercel adapter shim design

Hydrogen's runtime contract and Vercel's Node/serverless request contract are not identical. The shim must be deliberately small and isolated. It must:

- Export the Vercel Node function entrypoint expected by the selected Vercel runtime.
- Accept all required HTTP methods used by the app (at minimum GET, HEAD, POST; include other methods only where the route contract requires them).
- Construct a standards-compatible Web `Request` from the incoming Node/Vercel request:
  - Preserve method, URL including query string, headers, and host/protocol handling.
  - Preserve request bodies for non-GET/HEAD methods without consuming the stream twice.
  - Set Node's required `duplex: "half"` option when constructing a streaming request body, where applicable.
  - Avoid buffering unbounded request bodies into memory.
- Supply the environment/load context expected by the Hydrogen server entry. Map only the four audited Phase 1 application variables; provide `NODE_ENV` as the runtime mode. Keep all values placeholders in preview.
- Invoke the scaffold's actual Hydrogen/React Router request handler using the exact server-entry API supported by its pinned versions.
- Return the resulting Web `Response` through Vercel correctly:
  - Preserve status and status text.
  - Preserve response headers, including multiple `Set-Cookie` headers without collapsing them.
  - Stream the response body where the Vercel runtime supports streaming; do not eagerly buffer HTML/asset responses.
  - Handle a null body for HEAD/204/304 responses correctly.
- Surface errors to server logs without logging secrets, cookies, authorization headers, or participant content.
- Respect Vercel function execution/time/memory limits and avoid relying on long-lived process memory for sessions, locks, or rate limits.
- Keep static assets served from the correct build output/public path, with immutable asset caching only for fingerprinted assets.

**Do not write the shim against guessed Hydrogen APIs.** First inspect the actual scaffold's `server.ts`, `entry.server.tsx`, `vite.config.ts`, route config, and package exports. The shim's exact imports and handler signature are version-specific and must be based on those files.

### Adapter failure modes to test

- Request URL reconstructed with the wrong host, protocol, base path, or query string.
- Body stream consumed before the Hydrogen handler reads it; missing `duplex: "half"`.
- Cookie headers collapsed, lost, or serialized incorrectly.
- Response body buffered, truncated, or closed before streaming completes.
- HEAD/204/304 responses incorrectly given a body.
- `SESSION_SECRET` or public configuration missing at runtime, renamed, or populated only in local Vite dev but not in Vercel.
- Static assets or route assets resolve to the wrong root when the app is deployed from a subdirectory.
- Session storage or cache behavior accidentally assumes a persistent Node process.
- Function timeout or memory ceilings hit under streaming or larger responses.
- Vercel rewrites accidentally route production traffic away from the currently live Next.js deployment.

### Phase 3 — real Vercel preview verification (not performed in this PR)

The local `vite preview` 500 is not proof that the Vercel adapter is broken or working. The local preview command does not provide the same environment bindings as the Hydrogen runtime or the eventual Vercel function. Conversely, a local `npm build` and route smoke test do not prove production serving works.

A valid verification requires a separate Vercel Preview deployment of the candidate branch/project with placeholder-only environment values. Do not attach `buildingdreams.life`, change DNS, promote to Production, or change the existing production project's settings.

Verification checklist:
1. Confirm the preview deployment is built from the intended branch and commit.
2. Confirm Vercel build output shows the expected Node runtime/function entrypoint and no unresolved adapter/build warnings.
3. Request `/` and `/prezzure` over HTTPS from the actual Vercel Preview URL; verify status, content, asset loads, and client hydration.
4. Verify the Golden City Crest asset URL returns 200 with the correct content type and visual placement.
5. Exercise redirects, query strings, cookies, HEAD, and a representative POST route that does not invoke chat or external services.
6. Confirm placeholder storefront configuration does not accidentally reach a real store; any expected store-dependent route behavior is explicitly documented.
7. Inspect function logs for environment-binding, streaming, and runtime errors. Redact all sensitive values.
8. Re-run typecheck and production build from a clean install using the committed lockfile.
9. Record preview URL, commit SHA, test results, and known limitations in the PR. Do not promote or switch domains.

Only after ALLWAYZ reviews the evidence and explicitly authorizes the next step should a separate production cutover plan be prepared. The Next.js deployment remains the rollback baseline until the cutover is explicitly approved.

## Participant-safety gate

Gap A4 in `docs/GAP_REGISTER.md` remains P1 and launch-blocking for participant-facing PREZZURE use. Do not port chat prompts, chat messaging, the old `/prezzure/chat` route, or a chat API adapter in this migration. A future chat implementation requires a reviewed crisis-detection/escalation policy, tested response behavior, clear human handoff, and the corresponding privacy and safety review before exposure to participants.

## Explicitly out of scope

- Merge, deploy, publish, or production promotion.
- Vercel project settings, domains, DNS, aliases, rewrites on the live project, or traffic routing.
- Shopify/storefront connections or real Storefront API credentials.
- Real secrets, API tokens, customer-account credentials, or production session secrets.
- React or React Router upgrades.
- PREZZURE chat migration or participant-facing chat activation.
- Any change to the live Next.js application or its existing Vercel deployment.

## Acceptance criteria for the actual migration PR

- Source scaffold provenance and full tracked file inventory are recorded.
- Exact environment variables are inventoried from the scaffold source, with each variable's purpose and placeholder/real status.
- React and React Router pins are unchanged.
- Crest asset and crest band placement are preserved exactly.
- `/` and `/prezzure` build and route smoke tests pass in the candidate.
- Vercel adapter is based on actual scaffold server APIs, not guessed imports.
- Preview verification is completed on Vercel without changing production.
- Chat remains unported and A4 remains visibly open.
- The current Next.js production deployment remains untouched.
