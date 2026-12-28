# BUILDING DREAMS

**People deserve more than survival.**

Building Dreams is a dignity-first community program in formation. Its work is organized around five pillars:

**RESTORE · FUEL · BUILD · CONNECT · GROW**

PREZZURE AI is an optional companion technology **under Building Dreams**. It can help make unfamiliar systems and next steps easier to understand. It is never the parent, never a gate, and never a substitute for essential human support.

## Start here

- **[BUILDING-DREAMS.md](BUILDING-DREAMS.md)** — canonical repository map, doctrine, application boundaries, and owner-only actions.
- **[DEPLOY.md](DEPLOY.md)** — current Vercel production record, Git deployment gap, and legacy Render status.
- **[docs/](docs/)** — architecture, foundation, privacy, security, roadmap, and gap register.
- **[docs/ROOT_SCAFFOLD_ARCHIVE_PLAN.md](docs/ROOT_SCAFFOLD_ARCHIVE_PLAN.md)** — proposal for safely retiring the historical root Hydrogen scaffold.

## The application

The only Building Dreams application source is in **[`combined/`](combined/)**. It is a Hydrogen / React Router application intended to deploy from that directory to the Vercel project `building-dreams-combined`.

The Vercel project is Git-linked to this repository. Its production branch is represented as `main` in the recorded production deployment metadata. The latest successful Vercel production deployment returned by the account was READY on 2026-12-23 from commit `db3ce0191a2d21ff0d2ac37f75322927cb119017` (PR #88). Repository `main` has since advanced to `4a711041945b656432868c6b4b7798836b2d7f0e` (PR #96, 2026-12-27), with no later production deployment present in the inspected Vercel history. Git-link presence is verified; successful automatic deployment after the billing interruption is not.

The legacy Render service `04-building-dreams-hydrogen-combined` is suspended by billing and is not the production target. Do not redeploy it or treat it as a rollback.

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

A merge to `main` is intended to trigger the Vercel production deployment. The latest audit did not find a production deployment for the current main head, so auto-deploy must not be described as verified until a new production deployment is recorded and the canonical URL is checked. ALLWAYZ approves merges, deployments, DNS changes, hosting-plan changes, environment variables, workflow changes, and destructive archive operations. Work is proposed in draft PRs; do not merge or deploy.
