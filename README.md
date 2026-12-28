# BUILDING DREAMS

**People deserve more than survival.**

Building Dreams is a dignity-first community program in formation. Its work is organized around five pillars:

**RESTORE · FUEL · BUILD · CONNECT · GROW**

PREZZURE AI is an optional companion technology **under Building Dreams**. It can help make unfamiliar systems and next steps easier to understand. It is never the parent, never a gate, and never a substitute for essential human support.

## Start here

- **[BUILDING-DREAMS.md](BUILDING-DREAMS.md)** — canonical repository map, doctrine, application boundaries, and owner-only actions.
- **[DEPLOY.md](DEPLOY.md)** — current Vercel deployment receipts and remaining verification gaps.
- **[docs/](docs/)** — architecture, foundation, privacy, security, roadmap, and gap register.
- **[docs/ROOT_SCAFFOLD_ARCHIVE_PLAN.md](docs/ROOT_SCAFFOLD_ARCHIVE_PLAN.md)** — proposal for safely retiring the historical root Hydrogen scaffold.

## The application

The only Building Dreams application is in **[`combined/`](combined/)**. It is a Hydrogen / React Router application built from that directory and served by the Vercel project `building-dreams-combined`.

The Vercel production deployment record currently shows commit `db3ce019` (PR #88) as READY. PR #87 was merged afterward as commit `ffe0e97`, but that newer commit is not the recorded production deployment. A READY deployment is not proof that the latest main commit is live. See [DEPLOY.md](DEPLOY.md).

Run application commands from `combined/`, not from the repository root:

```sh
cd combined
npm ci
npm run dev
npm run typecheck
npm run build
npm test
```

The root-level Hydrogen storefront scaffold is historical We Rise Above template stock. It is not the Building Dreams website. Do not build, deploy, copy from, or dispatch its Oxygen workflow for this project.

## Doctrine that does not move

- Essential help never depends on AI, an account, or personal-data disclosure.
- For a mental-health crisis, surface **988 first** (call or text). For immediate danger or urgent medical emergencies, call **911**.
- PREZZURE is an optional companion, not crisis care or a professional service.
- Building Dreams is **not incorporated**, has **no established funding**, and the physical center is **not open**. Do not imply otherwise.
- Never invent programs, services, open hours, locations, partners, testimonials, donations, or impact numbers.

## Release boundary

Vercel is the sole production deploy door for Building Dreams. The intended application root is `combined/`; the exact Vercel Root Directory and automatic-deployment toggle still require owner-side verification. Do not treat a merge to `main` as shipped until the production deployment commit and live routes prove it. ALLWAYZ approves merges, production deployments, DNS changes, environment variables, workflow changes, and destructive archive operations. Work is proposed in draft PRs; do not merge or deploy.
