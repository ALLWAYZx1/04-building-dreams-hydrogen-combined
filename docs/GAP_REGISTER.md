# Gap Register — Building Dreams

**Last reviewed:** 2026-12-18  
**Scope:** Live Hydrogen application in `combined/`, public website, deployment configuration, companion safeguards, and organizational readiness.  
**Evidence:** Repository files, GitHub branch/workflow metadata, read-only Render and Railway account inspection, and a live fetch of the public domain and Render origin.

This register separates implemented code from verified operations and from organizational decisions. A gap closes only when its stated evidence exists. Editing this file alone never closes a gap.

## Current truth

- The public website is live. The application is served by Render service `building-dreams` from repository directory `combined/`.
- Render is on the Free plan. A free web service may sleep after 15 minutes idle and take about one minute to wake.
- Railway still contains a legacy Building Dreams service, but its latest deployment failed. It is not a verified rollback target.
- The global 911 / 988 / Text 988 / human-contact strip is rendered from the app root. The companion API has a crisis gate and automated tests.
- The companion is a public prototype, not a crisis service, case-management system, or service-intake channel. It stores no Building Dreams participant records.
- Building Dreams is **not incorporated**, has **no established funding**, and the physical center is **not open**. No pilot, location, hours, donations, service availability, staffed response, or partnership may be implied without new evidence.

## Implemented baseline — evidence present

| Area | Current evidence | Boundary |
|---|---|---|
| Runtime and dependencies | Node 24 declared; `combined/package-lock.json` committed | Keep application commands inside `combined/` |
| CI | `.github/workflows/main.yml` runs `npm ci`, typecheck, build, and tests from `combined/` on PRs and pushes to `main` | Workflow existence is not proof that a specific run passed |
| Tests | Node test suite includes crisis, production-adapter, and static-asset coverage | Automated tests do not replace professional safety review or live browser QA |
| Crisis gate | `combined/app/lib/crisis.server.ts` evaluates self-harm, emergency, minor-safety, and ambiguous signals | Heuristic gate; never claim perfect detection or crisis-care capability |
| Global human-help strip | `combined/app/root.tsx` renders Call 911, Call 988, Text 988, and email on app routes | Keep visible and accessible; it is not proof of staffed response |
| Offline fallback | `combined/public/offline.html` includes direct 911 and 988 links | Offline page does not create a staffed service |
| Data minimization | Chat has no persistence or participant-record database connection | Do not add records without governance and security gates |
| Protected content | Chat rejects immigration, visa, and documentation details before provider forwarding | Never ask for or store immigration status |

## Open engineering and operational gaps

Severity: **P1** blocks the related release or data-handling phase; **P2** required before a public pilot; **P3** hardening or ongoing operations.

### Hosting and release operations

| ID | Gap | Severity | Evidence required to close |
|---|---|---:|---|
| H1 | Render Free service can sleep after 15 minutes idle and take about one minute to wake. This creates a first-request delay. | P1 | Owner-approved always-on hosting decision or an accepted operating plan with measured cold-start behavior |
| H2 | No Render health-check path is configured. | P2 | Add a safe health endpoint and configure it in a separate tested PR |
| H3 | No verified uptime, latency, or deploy-failure alert is documented. | P2 | Demonstrated alert route and test notification |
| H4 | Railway's legacy `building-dreams-hydrogen-combined` service has a failed deployment and no custom domain; it is not a rollback target. The apex-to-www redirect works, but its DNS/redirect provider is not established by current receipts. | P2 | Owner verifies DNS/redirect provider and decides whether the legacy Railway service is retained |
| H5 | Render auto-deploy is enabled for `main`; every merge is a production release. | P1 | Release approval discipline maintained; do not treat merge as a staging-only action |
| H6 | GitHub `main` is not protected and has no required status checks in the inspected branch metadata. | P1 | ALLWAYZ configures and verifies branch protection / required checks in GitHub settings |

### Companion and API safeguards

| ID | Gap | Severity | Evidence required to close |
|---|---|---:|---|
| A1 | Crisis detection is heuristic and language coverage is limited. Tests cover representative cases, not every way a crisis can be expressed. | P1 | Qualified independent safety review, documented limitations, expanded adversarial tests, and an approved human escalation model |
| A2 | Rate limiting is in process memory (20 requests per minute per IP) and resets on restart or instance replacement. | P2 | Distributed rate limit demonstrated across instances and restarts |
| A3 | The API parses JSON before enforcing an explicit request-byte limit at the application edge. | P2 | Enforced request-size limit before body parsing, with tests for oversized requests |
| A4 | No provider-side spend cap, budget alert, or companion cost-monitoring procedure is documented. | P2 | Owner-approved provider limits and a tested alert |
| A5 | The human email is a contact route, not a verified staffed or monitored escalation queue. No response owner, hours, or after-hours procedure is approved. | P1 | Named human owner, coverage hours, response expectations, and safe escalation procedure approved before any workflow relies on human follow-up |
| A6 | The public companion is not suitable for intake, eligibility decisions, case narratives, or participant records. | P1 | Keep those workflows out of the companion; any future service workflow requires a separate approved design |

### Data, identity, and governance infrastructure

| ID | Gap | Severity | Evidence required to close |
|---|---|---:|---|
| D1 | No confirmed Supabase project, production database, or schema is connected to this app. | P1 | Owner confirms the intended backend and approves schema, access model, and migration plan |
| D2 | Retention, export, and deletion rules are not approved or implemented because participant records are not being collected. | P1 | Approve rules per data class and prove the user-facing and operational deletion path before collection |
| D3 | No production backup/restore process has been demonstrated. | P2 | Successful restore exercise with documented recovery point and recovery time |
| D4 | No audit-event system exists for future sensitive staff actions. | P2 | Minimal audit-event design and tests before staff workflows exist |
| D5 | No authentication, participant accounts, or role-based staff workflows exist. | P1 | Explicit product and governance approval plus server/database-enforced authorization tests before implementation |

### Public platform, accessibility, and performance

| ID | Gap | Severity | Evidence required to close |
|---|---|---:|---|
| P1 | The public site is a program overview, not a verified service directory. No live resource catalog with service hours, availability, and verification timestamps is implemented. | P1 | Publish a reviewed resource set with source, owner, verification timestamp, and stale-data handling |
| P2 | No recorded manual keyboard, screen-reader, mobile, reduced-motion, or low-bandwidth acceptance pass exists for the full site. | P2 | Dated test log across homepage, companion, crisis/help strip, and offline state |
| P3 | No visual-regression screenshot suite is wired into CI. | P3 | Approved screenshot baseline and repeatable visual test workflow |
| P4 | No documented performance budget or measured low-end-device baseline exists. | P2 | Budget and measured results on representative mobile/low-bandwidth conditions |

## Organizational and service-readiness gaps

These are owner/governance decisions, not engineering defaults. They remain **unconfirmed** until real evidence exists:

- Incorporation, EIN, 501(c)(3) status, jurisdiction, and board.
- Fiscal sponsor or other approved legal/financial host.
- Funding, insurance, permits, and donation infrastructure.
- Physical center location, opening date, operating hours, and facility readiness.
- Confirmed service providers, partner agreements, and verified resource availability.
- Named staff and volunteer roles, safeguarding responsibilities, coverage, and escalation hours.
- Community-informed pilot scope, informed-consent process, and go/no-go approval.

Do not represent any item above as complete. The public site must continue to say plainly that the center is not open and that funding/donations are not established.

## How this register is used

1. Every PR touching a gated area names the relevant gap IDs.
2. A gap closes only with the evidence listed in its row.
3. A passing build does not close a hosting, accessibility, governance, or live-service gap.
4. Changes to participant data, crisis handling, or human escalation require explicit owner review.
5. Recheck this register at every roadmap phase gate.
