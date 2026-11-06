# Building Dreams GitHub Audit — 2026-11-05

**Repository:** `ALLWAYZx1/Building-Dreams`  
**Audited ref:** `main`  
**Audited commit:** `9b4880e69b1d81146b2267f8dff3b60c03e72a1f`  
**Scope:** Read-only inspection of repository metadata, tracked file tree, product documentation, app entry page, chat API route, package manifest, environment example, and recent commit/branch state.  
**Change policy:** This audit is delivered on a feature branch. No production branch changes, merges, deployments, service integrations, or data migrations were performed.

## Executive assessment

The repository contains meaningful Building Dreams nonprofit planning and a designed public-facing landing page, but its identity and application boundaries are inconsistent. The nonprofit foundation document correctly states that Building Dreams and PREZZURE AI are separate initiatives. The README, architecture document, chat API prompt, and homepage navigation still describe or route into PREZZURE as part of the same product experience.

**Recommendation:** Treat Building Dreams as the nonprofit project and source of truth. Keep PREZZURE AI separate. Any future connection must be optional, separately consented to, and unnecessary for accessing essential services. Build the nonprofit's public resource directory first; do not begin collecting participant records until governance, privacy, authorization, and operational readiness are verified.

## Verified repository state

- Private repository; default branch is `main`.
- Main was at commit `9b4880e` (2026-10-31) at audit time.
- The repository has a nonprofit feature branch, `feat/building-dreams-nonprofit-foundation`, and a PREZZURE companion branch, `feat/prezzure-companion-first-foundation`.
- The tracked application is a small Next.js App Router project with a public homepage, a PREZZURE route, and an API chat route.
- The repository contains `docs/BUILDING_DREAMS_NONPROFIT_FOUNDATION.md`, which establishes a strong nonprofit/product boundary and service safeguards.
- No lockfile appears in the inspected tracked file tree.
- No test, lint, typecheck, or CI workflow files appear in the inspected tracked file tree.
- No Supabase schema/migrations or confirmed backend implementation appears in the inspected tracked file tree.
- No authenticated participant accounts or persistent participant storage are demonstrated by the inspected application code.

## Findings

### P0 — Resolve product identity and repository boundary

**Evidence**
- `README.md` calls the repository PREZZURE AI and says Building Dreams and PREZZURE are one evolving product/codebase.
- `docs/ARCHITECTURE.md` repeats that same combined-product framing.
- `docs/BUILDING_DREAMS_NONPROFIT_FOUNDATION.md` says Building Dreams is the nonprofit and PREZZURE AI is a separate ecosystem.
- `app/page.tsx` links directly to `/prezzure` in its main navigation, hero actions, pilot CTA, and footer.
- `app/api/chat/route.ts` describes the AI companion as part of the PREZZURE app by Building Dreams.

**Risk**
The repo communicates two incompatible product boundaries. This can create governance, privacy, public messaging, and implementation confusion.

**Action**
1. Make the nonprofit foundation document the governing product brief for this repository.
2. Rewrite README and architecture around Building Dreams only.
3. Remove PREZZURE as a primary navigation destination from the nonprofit public experience.
4. Keep any future PREZZURE connection outside essential-service workflows and disabled unless separately approved and consented to.
5. Decide whether PREZZURE code should be moved to its own repository before any deletion or large refactor. Preserve history; do not delete it as part of a documentation cleanup.

### P1 — Stabilize dependencies and reproducible builds

**Evidence**
- `package.json` uses floating `latest` versions for Next.js, React, React DOM, TypeScript, and type packages.
- No package lockfile was present in the inspected tracked tree.

**Risk**
Builds can change without a code change, and local/CI/production installs may resolve different dependency versions.

**Action**
1. Confirm the intended Node.js runtime and package manager.
2. Select compatible, explicit dependency versions.
3. Generate and commit the matching lockfile.
4. Add a clean-install production build check.
5. Perform dependency updates in reviewable branches.

### P1 — Establish automated quality gates

**Evidence**
- No test, lint, typecheck, or GitHub Actions workflow files appeared in the inspected tree.
- Existing scripts expose only `dev` and `build`.

**Risk**
Changes can be merged without repeatable checks for build health, accessibility regressions, or security-sensitive behavior.

**Action**
1. Add lint and typecheck scripts.
2. Add a minimal test framework for key public flows and shared utilities.
3. Add GitHub Actions for clean install, lint, typecheck, tests, and production build.
4. Require checks on pull requests where repository settings permit.

### P1 — Keep the chat endpoint out of nonprofit service delivery

**Evidence**
- `app/api/chat/route.ts` accepts unauthenticated chat requests and sends prompts to an external model provider when a server key is configured.
- Rate limiting is held in process memory and explicitly resets per server instance.
- No participant authentication, persistent storage, or service authorization is implemented in this route.
- `.env.example` documents a Gemini key and mock mode.

**Risk**
This endpoint is not a participant-support system and must not receive identifiable service-request or case information. In-memory rate limiting is not a dependable abuse-control boundary across server instances.

**Action**
1. Do not route participant service requests, eligibility, prioritization, or case notes through this endpoint.
2. Keep AI out of the initial nonprofit MVP.
3. If retained for a separately governed PREZZURE product, move it to that product's repository and add provider-side cost controls, robust distributed rate limiting, input/body limits, authentication where appropriate, and security tests.
4. Never expose provider keys to browser code.

### P1 — Replace the generic security policy

**Evidence**
- `SECURITY.md` contains placeholder supported-version rows (5.1.x, 5.0.x, 4.0.x) and generic reporting instructions without an actual reporting contact or process.

**Risk**
The policy is misleading and does not tell a reporter how to responsibly disclose a vulnerability.

**Action**
Publish a truthful policy with supported-version scope, a monitored reporting channel, expected acknowledgement/update timing, and a private disclosure process. Do not publish a personal email address until an approved contact is selected.

### P2 — Turn the nonprofit foundation into an implementation-ready public MVP

**Existing strengths**
- Five service pillars: Restore, Fuel, Build, Connect, Grow.
- Strong dignity-first safeguards: essential help does not depend on accounts, AI, personal-data disclosure, goal completion, or progress.
- Clear human-assisted alternatives.
- Role boundaries and an initial data model.
- A phased delivery plan and acceptance checklist.
- Homepage language already presents the initiative as a developing concept rather than claiming legal status, funding, or partnerships are established.

**Recommended first release**
1. Public service and resource directory with no sign-in.
2. Service/location/hours/accessibility information, with verification timestamps and stale-data warnings.
3. Clear human contact route.
4. Mobile, keyboard, screen-reader, and low-bandwidth support.
5. No participant profiles, service-request database, AI, or sensitive data collection in this first slice.

**Do not publish invented service hours, locations, partners, funding, legal status, or availability.**

### P2 — Complete operational and governance decisions before intake

The foundation document correctly leaves these unresolved:
- Pilot community, host location, and first service.
- Legal structure, jurisdiction, board/governance, and tax status.
- Fiscal/host partner decision.
- Confirmed backend project and schema.
- Staff/volunteer responsibilities and service hours.
- Funding, insurance, permits, food safety, safeguarding, and facility requirements.
- Retention periods and approved contact channels.

These are not code defaults. Keep them explicitly unconfirmed until verified.

## Recommended execution sequence

| Order | Workstream | Deliverable | Gate |
|---|---|---|---|
| 1 | Identity separation | Building Dreams-only README and architecture; remove PREZZURE cross-promotion from nonprofit navigation | Review PR; no code deletion |
| 2 | Build stability | Pinned dependencies, lockfile, runtime declaration | Clean install + production build |
| 3 | Quality gates | CI for lint, typecheck, tests, build | All checks pass |
| 4 | Public MVP | Verified service directory and human contact path | Accessibility and content review |
| 5 | Governance readiness | Confirm pilot, legal/operational owners, privacy and retention decisions | Explicit go/no-go |
| 6 | Restricted workflows | Only after governance: scoped intake/staff tools and database authorization | Cross-user/role isolation tests |
| 7 | Pilot readiness | Staff procedures, backup/restore, incident response, supervised testing | Explicit go/no-go |

## Not performed

- No commits to `main`.
- No merge or deployment.
- No Supabase project inspection or schema changes.
- No Vercel settings changes.
- No deletion or movement of PREZZURE code.
- No participant data collection or external partner contact.

## Audit conclusion

The project has a credible mission foundation and useful first-page design. The next high-value move is not adding AI or collecting participant information. It is aligning the repository with the nonprofit's independent identity, making builds reproducible, adding automated checks, and shipping a trustworthy public resource directory that keeps human support at the center.
