# Building Dreams — repository map

This repository is the home of **Building Dreams** and **PREZZURE AI**, its companion technology. Building Dreams is the parent; PREZZURE AI operates under it as an optional companion layer. It is never a separate parent organization, a service gate, or a requirement for receiving help.

## The live application lives in `combined/`

- **Application source root:** `combined/` — the only Building Dreams website tree.
- **Stack:** Hydrogen / React Router, React 19, Node 24 (see `combined/package.json`).
- **Production platform:** Vercel team PREZZURE.
- **Vercel project:** `building-dreams-combined`.
- **Source repository:** `ALLWAYZx1/04-building-dreams-hydrogen-combined`.
- **Deployment evidence:** the latest recorded READY production deployment is commit `db3ce019` (PR #88), created 2026-12-27 18:48 PT.
- **Newer main commit:** PR #87 merged as `ffe0e97`; it is newer than the recorded production deployment and is not shown as deployed.
- **Production domains listed on the Vercel project:** `buildingdreams.life` and `www.buildingdreams.life`.
- **Canonical host in application metadata:** `https://buildingdreams.life/` (apex).
- **Expected Vercel project root:** `combined/`. The connected Vercel project-details response did not expose the saved Root Directory or production-branch setting, so those settings remain owner-side verification items.
- **Auto-deploy:** not verified as enabled. The PR #87 merge-to-production gap is evidence that a merge must not be assumed to have shipped.

See [DEPLOY.md](DEPLOY.md) for deployment receipts and the remaining release checks.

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

The repository root also contains a historical Hydrogen storefront scaffold. It is not built or served by the Building Dreams Vercel project.

- Root `app/`, root `package.json`, root `public/`, and related storefront files are not the Building Dreams app.
- The root `app/root.tsx` contains We Rise Above's GTM and Meta Pixel identifiers. They are another project's tracking IDs and must never enter `combined/`.
- See `app/DO-NOT-DEPLOY.md`.
- `.github/workflows/oxygen-deployment-1000186123.yml` is a manual, confirm-gated workflow that builds the root scaffold. Never dispatch it for Building Dreams.
- Do not copy root scaffold files into `combined/`, and do not modify the root application tree as part of Building Dreams work.

The root README and AGENTS instructions are pointers to this map, not application build targets. See [docs/ROOT_SCAFFOLD_ARCHIVE_PLAN.md](docs/ROOT_SCAFFOLD_ARCHIVE_PLAN.md) for a proposal to archive the leftover scaffold in a separate owner-approved operation.

## History and canonical records

- Generated from We Rise Above Hydrogen template stock on 2026-11-06; the Building Dreams app was later consolidated into `combined/`.
- Render and Railway references in older records describe historical hosting investigations, not the current authorized production deploy door.
- `docs/` contains architecture, foundation, companion, privacy, security, roadmap, and gap-register records.
- The original `ALLWAYZx1/Building-Dreams` repository remains an archive; it is not the live application source.

## Owner-only actions

ALLWAYZ retains approval for merges, production deployments, DNS, hosting plan changes, environment variables, workflow changes, and destructive archive operations. Engineering work is proposed in draft PRs only.
