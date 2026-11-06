# Gap Register — Infrastructure, Testing, Accessibility, Deployment

**Purpose:** One honest list of what is missing or unproven, so nothing is discovered by accident in front of participants. Sources: repository inspection and [GITHUB_AUDIT_2026-11-05.md](GITHUB_AUDIT_2026-11-05.md) (PR #6). Status as of 2026-11-05. Severity: **P1** = blocks the phase it gates; **P2** = must fix before pilot; **P3** = track and schedule.

## Build and dependency infrastructure

| # | Gap | Severity | Gate |
|---|---|---|---|
| B1 | `package.json` pins every dependency to `latest`; no lockfile exists. Builds are not reproducible. | P1 | Any release |
| B2 | Node.js runtime / package manager not declared (no `engines`, no `.nvmrc`). | P2 | CI setup |
| B3 | No environment validation: missing `GEMINI_API_KEY` surfaces only as a runtime 503; no startup check of required env vars. | P3 | Hardening |
| B4 | `.env.example` documents Gemini + mock mode only; future Supabase variables and per-environment separation are undefined. | P3 | Backend phase |

## Testing and quality gates

| # | Gap | Severity | Gate |
|---|---|---|---|
| T1 | No test framework, no tests of any kind. | P1 | Participant data |
| T2 | No lint or typecheck scripts (only `dev` / `build`); TypeScript is present but never run as a gate. | P1 | CI setup |
| T3 | No CI (no GitHub Actions workflows). Nothing runs automatically on a PR. | P1 | Any merge discipline |
| T4 | Authorization/isolation tests do not exist because no auth or restricted data exists yet — they must be written *with* the first restricted table, not after (cross-user, cross-partner, escalation, revoked access). | P1 | Restricted workflows |
| T5 | No accessibility test tooling or manual test log (keyboard, screen reader, reduced motion). | P2 | Public MVP |

## Application and API safeguards

| # | Gap | Severity | Gate |
|---|---|---|---|
| A1 | Chat route is unauthenticated and public. Acceptable only while it stores nothing and stays out of service delivery; it must never receive service requests, eligibility questions, or case information. | P1 | Ongoing boundary |
| A2 | Chat rate limiting is in-memory per instance and resets on restart — not a real abuse or cost control. No provider-side budget cap or alert is documented. | P2 | Public launch |
| A3 | No request body size limit at the platform edge; route enforces message count/length only after JSON parse. | P3 | Hardening |
| A4 | No content/crisis handling in the chat route: nothing detects a crisis disclosure or returns the escalation response required by [PRIVACY_AND_PARTICIPANT_PROTECTION.md](PRIVACY_AND_PARTICIPANT_PROTECTION.md) §7. **The companion must not be offered to participants until this exists.** | P1 | Participant-facing use |
| A5 | Chat has no authentication, no per-user controls, and no audit trail — fine for a prototype, disqualifying for any participant data. | P1 | Participant data |

## Data and backend infrastructure

| # | Gap | Severity | Gate |
|---|---|---|---|
| D1 | No backend is connected: no confirmed Supabase project, no schema, no migrations. The foundation document's data model is a plan, not an implementation. | P1 | Phases C–D |
| D2 | Retention periods, deletion workflows, and export are undecided (governance decisions, tracked in the foundation document §8). Default until decided: collect nothing that needs them. | P1 | Participant data |
| D3 | No backup or restore procedure exists or has been demonstrated. | P2 | Pilot |
| D4 | No audit-event system exists yet; required before staff perform sensitive actions in the system. | P2 | Restricted workflows |

## Accessibility

| # | Gap | Severity | Gate |
|---|---|---|---|
| X1 | Onboarding documents good intent (buttons/inputs, progress bar, reduced-motion), but no recorded keyboard or screen-reader test pass exists for any page. | P2 | Public MVP |
| X2 | No low-bandwidth or low-end-device performance budget; the public directory must be usable on poor connections (foundation Phase B requirement). | P2 | Public MVP |
| X3 | No plain-language review process for public copy; access instructions must be understandable without jargon (foundation data model requires plain-language eligibility/access text). | P3 | Content workflow |

## Deployment and operations safeguards

| # | Gap | Severity | Gate |
|---|---|---|---|
| O1 | Deployment state is asserted (Vercel) but not verified from this repository: no deployment config, protection settings, or environment inventory in-repo. A stray `.vercel-redeploy` marker file exists without explanation. | P2 | Release discipline |
| O2 | No documented rollback procedure, despite a known-good-deployment expectation in the security baseline. | P2 | Pilot |
| O3 | No monitoring, alerting, or cost alarms (sign-in anomalies, error spikes, AI spend). | P2 | Public launch |
| O4 | No incident response contact or log format exists. | P2 | Pilot |
| O5 | Branch protection / required checks on `main` are unverified from the repo; merges are currently possible without any automated gate. | P1 | Merge discipline |
| O6 | Account-level protections (MFA/passkeys on GitHub, Vercel, registrar, email) are required by the security baseline but not verifiable from the repository — status must be confirmed by the account owner, not assumed. | P1 | Ongoing |

## Governance gaps (not engineering defaults)

Pilot community and host location · legal structure, jurisdiction, board, tax status · fiscal/host partner decision · named staff/volunteer responsibilities and hours · funding, insurance, permits, food safety, safeguarding, facility requirements · retention periods · approved contact channels · a monitored security-reporting contact for [SECURITY.md](../SECURITY.md). Each stays explicitly **unconfirmed** until verified — see foundation document §8.

## How this register is used

- Every PR that touches a gated area links the gap ID it addresses or accepts.
- A gap closes only with evidence (a passing check, a demonstrated restore, a recorded test pass) — never by editing this file alone.
- Reviewed at each phase gate in the [roadmap](ROADMAP.md).
