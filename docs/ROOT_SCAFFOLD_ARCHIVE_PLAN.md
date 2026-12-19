# Historical root Hydrogen scaffold — archive plan

**Status:** Proposal only. No files moved, disabled, deleted, or modified by this plan.  
**Owner:** ALLWAYZ  
**Scope:** Historical repository-root We Rise Above Hydrogen scaffold in `04-building-dreams-hydrogen-combined`.

## Why this plan exists

The repository contains two different application trees:

- `combined/` is the Building Dreams application served by Render.
- The repository-root Hydrogen app is leftover We Rise Above storefront template stock from the original repository setup.

The root scaffold is a deployment and operator-confusion risk. Its presence does not make it part of the Building Dreams product.

## Known evidence and hazards

- Render service `building-dreams` is configured with root directory `combined`.
- Root `package.json`, root `app/`, root `public/`, and related root Hydrogen files are not the live Building Dreams application.
- Root `app/root.tsx` contains We Rise Above's GTM identifier `GTM-TW29LW4X` and Meta Pixel `2793791147688986`. These must never be copied into `combined/`.
- `app/DO-NOT-DEPLOY.md` already marks the root app as non-production.
- `.github/workflows/oxygen-deployment-1000186123.yml` is a manual, confirm-gated workflow that builds the root tree. It is not the Building Dreams deployment path.
- Root `README.md` and `AGENTS.md` were generic Hydrogen instructions. They now point operators to this repository map and the archive plan.

## Proposed archive destination

After a separate inventory and owner approval, archive the historical root application files under a clearly named directory such as:

```text
archive/root-hydrogen-wra-scaffold-2026-11-06/
```

This destination is a proposal, not a created directory. Preserve the original file history through Git moves where practical. Do not archive canonical Building Dreams documentation, the `combined/` app, or the repository-level GitHub workflows as part of a bulk move.

## Safe sequence

### Stage 0 — freeze the boundary

- Keep `combined/` as the only app source.
- Keep root `app/`, root package/config files, and the Oxygen workflow untouched.
- Do not run the root app's build or deploy commands.
- Do not dispatch the Oxygen workflow.

### Stage 1 — inventory before moving

In a separate audit, enumerate every root-level file and directory and classify it as:

1. canonical Building Dreams documentation;
2. active `combined/` application;
3. historical storefront scaffold;
4. repository automation or policy;
5. unknown/shared dependency requiring owner review.

Search references to root paths in GitHub Actions, scripts, docs, branch rules, deployment settings, and external automation. Do not rely on code-search results alone; read the actual files and workflow definitions.

### Stage 2 — owner decision on the Oxygen workflow

The workflow lives under `.github/workflows/`, outside the proposed archive directory. ALLWAYZ must decide separately whether to leave it gated, disable it, or remove it through the GitHub owner interface. No workflow change is included here.

### Stage 3 — draft archive PR

Only after the inventory is complete and ALLWAYZ approves the scope:

- create a dedicated draft PR containing only the approved Git moves and pointer updates;
- preserve `app/DO-NOT-DEPLOY.md` with the archived scaffold;
- do not rewrite or delete the historical source;
- keep canonical docs and the active `combined/` tree in place;
- do not change DNS, Render, Railway, secrets, or production settings.

### Stage 4 — verify before merge

Require evidence that:

- Render still points to `combined/`;
- GitHub CI still runs from `combined/`;
- no workflow or automation expects the old root paths;
- the Building Dreams production routes and global crisis strip are unchanged;
- no We Rise Above tracking identifiers have entered `combined/`;
- repository links and instructions resolve after the proposed moves.

### Stage 5 — separate cleanup decision

Deleting archived files, removing the Oxygen workflow, or changing repository settings requires a new explicit ALLWAYZ decision. Archiving is not permission to destroy history or change a deployment.

## Rollback

If an approved archive PR causes a path or automation regression, revert that PR as a separate reviewed change. Do not attempt a production hotfix by copying the old storefront tree into `combined/`.

## Current decision

**No archive operation is authorized by this document.** The present safe state is to leave the historical root scaffold untouched, keep the new root README/AGENTS pointers in place, and make all Building Dreams application work inside `combined/`.
