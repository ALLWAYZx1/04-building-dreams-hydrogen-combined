# Building Dreams — repository map

This repository is the home of **Building Dreams** and **PREZZURE AI**, its companion technology. Building Dreams is the parent; PREZZURE AI operates under it as an optional companion layer. It is never a separate parent organization, a service gate, or a requirement for receiving help.

## The live application lives in `combined/`

- **Application root:** `combined/` — the only Building Dreams website tree.
- **Stack:** Hydrogen / React Router, React 19, Node 24 (see `combined/package.json`).
- **Hosting:** Vercel project `building-dreams-combined`, connected to this repository's `main` branch.
- **Public production host:** `https://buildingdreams.life` (also `www.buildingdreams.life`).
- **Latest Vercel production deployment:** READY on commit `db3ce0191a2d21ff0d2ac37f75322927cb119017`.
- **Current repository main:** `ffe0e97e6ed2b380dcd3df8e13724205995f9780`, two commits ahead of the latest production deployment.
- **Render mirror:** `https://building-dreams-tof4.onrender.com` returns HTTP 404 and is not a verified production or rollback route.
- **Railway legacy services:** offline; not a verified rollback.

See [DEPLOY.md](DEPLOY.md) for current hosting receipts, environment-variable gaps, and owner-only release decisions.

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
- The legacy root Oxygen workflow is being removed in draft PR #90. Never dispatch it for Building Dreams.
- Do not copy root scaffold files into `combined/`, and do not modify the root application tree as part of Building Dreams work.

The root README and AGENTS instructions are pointers to this map, not application build targets. See [docs/ROOT_SCAFFOLD_ARCHIVE_PLAN.md](docs/ROOT_SCAFFOLD_ARCHIVE_PLAN.md) for a proposal to archive the leftover scaffold in a separate owner-approved operation.

## History and canonical records

- Generated from We Rise Above Hydrogen template stock on 2026-11-06; the Building Dreams app was later consolidated into `combined/` and its public domain is now assigned to the Vercel Hydrogen project.
- `docs/` contains architecture, foundation, companion, privacy, security, roadmap, and gap-register records.
- The original `ALLWAYZx1/Building-Dreams` repository remains an archive; it is not the live application source.

## Owner-only actions

ALLWAYZ retains approval for merges, production deploys, DNS, hosting plan changes, environment variables, workflow changes, and destructive archive operations. Engineering work is proposed in draft PRs only.
