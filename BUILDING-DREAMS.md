# Building Dreams — repository map

This repository is the home of **Building Dreams** and **PREZZURE AI**, its companion technology. Building Dreams is the parent; PREZZURE AI operates under it as an optional companion layer. It is never a separate parent organization, a service gate, or a requirement for receiving help.

## The live application lives in `combined/`

- **Application root:** `combined/` — the only Building Dreams website tree.
- **Stack:** Hydrogen / React Router, React 19, Node 24 (see `combined/package.json`).
- **Hosting:** Render service `building-dreams`, root directory `combined`, branch `main`.
- **Build:** `npm install && npm run build`.
- **Start:** `npm run start`.
- **Auto-deploy:** enabled on Render; a merge to `main` is a production-release event.
- **Render origin:** `https://building-dreams-tof4.onrender.com`.
- **Public canonical host:** `https://www.buildingdreams.life`.
- **Apex behavior:** a live fetch on 2026-12-18 confirmed `buildingdreams.life` redirects to `www.buildingdreams.life`. The exact DNS/redirect provider was not independently established; do not infer or change DNS records from repository documentation.

See [DEPLOY.md](DEPLOY.md) for the hosting receipts, Render free-plan cold-start behavior, and the current Railway service status.

## Doctrine locks — do not break these

- Pillars: **RESTORE · FUEL · BUILD · CONNECT · GROW**.
- PREZZURE AI is an optional companion **under Building Dreams**, never a separate organization or prerequisite for support.
- Essential services never depend on AI, an account, personal-data disclosure, goal completion, or progress.
- For a mental-health crisis, surface **988 first** (call or text). For immediate danger or urgent medical emergencies, call **911**.
- The global app layout displays 911, 988, Text 988, and the human contact route on every application route.
- The companion is not medical, legal, therapeutic, emergency, or crisis care. A public contact email is not proof of a staffed or monitored crisis-response service.
- No immigration-status storage. The chat rejects immigration, visa, and documentation details before forwarding content to the model provider.
- **Status honesty:** Building Dreams is **not incorporated**, has **no established funding**, and the physical center is **not open**. Do not imply an EIN, 501(c)(3), active program, open facility, donation channel, established partnership, or service availability.
- Never invent testimonials, impact statistics, partners, resource hours, locations, or outcomes.

## Application routes

Routes under `combined/app/routes/` include the homepage, PREZZURE companion, chat API, crawler routes, and legacy companion redirect. The global crisis strip is rendered by `combined/app/root.tsx`.

## The repository-root tree is NOT the site

The repository root also contains a historical Hydrogen storefront scaffold. It is not built or served by the Render Building Dreams service.

- Root `app/`, root `package.json`, root `public/`, and related storefront files are not the Building Dreams app.
- The root `app/root.tsx` contains We Rise Above's GTM and Meta Pixel identifiers. They are another project's tracking IDs and must never enter `combined/`.
- See `app/DO-NOT-DEPLOY.md`.
- `.github/workflows/oxygen-deployment-1000186123.yml` is a manual, confirm-gated workflow that builds the root scaffold. Never dispatch it for Building Dreams.
- Do not copy root scaffold files into `combined/`, and do not modify the root application tree as part of Building Dreams work.

The root README and AGENTS instructions are pointers to this map, not application build targets. See [docs/ROOT_SCAFFOLD_ARCHIVE_PLAN.md](docs/ROOT_SCAFFOLD_ARCHIVE_PLAN.md) for a proposal to archive the leftover scaffold in a separate owner-approved operation.

## History and canonical records

- Generated from We Rise Above Hydrogen template stock on 2026-11-06; the Building Dreams app was later consolidated into `combined/` and cut over to Render.
- `docs/` contains architecture, foundation, companion, privacy, security, roadmap, and gap-register records.
- The original `ALLWAYZx1/Building-Dreams` repository remains an archive; it is not the live application source.

## Owner-only actions

ALLWAYZ retains approval for merges, production deploys, DNS, hosting plan changes, environment variables, workflow changes, and destructive archive operations. Engineering work is proposed in draft PRs only.
