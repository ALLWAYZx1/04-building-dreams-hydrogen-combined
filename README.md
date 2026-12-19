# BUILDING DREAMS

**People deserve more than survival.**

Building Dreams is a dignity-first community program in formation. Its work is organized around five pillars:

**RESTORE · FUEL · BUILD · CONNECT · GROW**

PREZZURE AI is an optional companion technology **under Building Dreams**. It can help make unfamiliar systems and next steps easier to understand. It is never the parent, never a gate, and never a substitute for essential human support.

## Start here

- **[BUILDING-DREAMS.md](BUILDING-DREAMS.md)** — canonical repository map, doctrine, application boundaries, and owner-only actions.
- **[DEPLOY.md](DEPLOY.md)** — verified Render/Railway hosting state and cold-start plan.
- **[docs/](docs/)** — architecture, foundation, privacy, security, roadmap, and gap register.
- **[docs/ROOT_SCAFFOLD_ARCHIVE_PLAN.md](docs/ROOT_SCAFFOLD_ARCHIVE_PLAN.md)** — proposal for safely retiring the historical root Hydrogen scaffold.

## The application

The only live Building Dreams app is in **[`combined/`](combined/)**. It is a Hydrogen / React Router application deployed from that directory to the Render service `building-dreams`.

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

Merging to `main` triggers the Render production auto-deploy. ALLWAYZ approves merges, deployments, DNS changes, hosting-plan changes, environment variables, workflow changes, and destructive archive operations. Work is proposed in draft PRs; do not merge or deploy.
