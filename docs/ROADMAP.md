# Roadmap — Building Dreams, with PREZZURE AI as its companion technology

Two tracks, one organization. **Track 1 is the nonprofit platform** — it leads. **Track 2 is PREZZURE AI**, the companion technology under Building Dreams — it supports and never gates Track 1. Sequence and phase gates follow the foundation document's delivery phases and the [gap register](GAP_REGISTER.md).

**Build rule:** Ship the smallest honest version. Prefer a working, truthful slice over simulated claims about services, AI, accounts, memory, or integrations. `main` changes only through reviewed PRs approved by ALLWAYZ.

## Track 1 — Building Dreams nonprofit platform

### Phase A — Foundation (in progress)
- [x] Establish repository and foundation document
- [x] Define pillars, safeguards, roles, and initial data model
- [x] Repository audit completed (PR #6)
- [x] Align README, architecture, and governance docs to the parent-nonprofit / companion structure
- [ ] Pin dependencies, commit a lockfile, declare the runtime (gap B1–B2)
- [ ] Add lint / typecheck / test scripts and CI (gaps T1–T3, O5)
- [ ] Confirm Supabase project and existing schema before creating any tables
- [ ] Approve role/permission matrix and data retention policy (governance)

### Phase B — Public service directory (first release)
- [ ] Pillar navigation (RESTORE · FUEL · BUILD · CONNECT · GROW) and resource search
- [ ] Service / location / hours / availability display with verification timestamps and stale-data warnings
- [ ] Clear, visible human contact route — no sign-in required anywhere in this phase
- [ ] Responsive, low-bandwidth friendly; keyboard, screen-reader, and reduced-motion checks recorded (gaps T5, X1–X2)
- [ ] Publish only verified information — never invented hours, locations, partners, or availability

### Phase C — Human support workflow
- [ ] Minimal service-request intake (service needed + safe contact preference only)
- [ ] Restricted staff queue, assignment, status, follow-up tasks
- [ ] Audit events for sensitive actions (gap D4)
- [ ] Human contact fallback at every step

### Phase D — Accounts and participant tools
- [ ] Optional participant accounts; participant-owned goals and preferences
- [ ] Row Level Security enforced and proven by isolation tests (gap T4)
- [ ] Account / data export and deletion workflows (gap D2)

### Phase E — Pilot readiness
- [ ] Accessibility, privacy, security, and mobile testing complete
- [ ] Staff / volunteer operating procedures written
- [ ] Backup and restore demonstrated (gap D3); rollback documented (gap O2)
- [ ] Supervised usability testing with informed consent
- [ ] Documented go / no-go decision before any public pilot

## Track 2 — PREZZURE AI companion (under Building Dreams)

### Now — prototype (honest state)
- [x] Pixel-first welcome and onboarding steps 1–4 (client-side only)
- [x] Chat shell via a secure server-side route; mock mode clearly labeled
- [ ] Crisis/escalation handling in the chat route per the protection standard §7 (gap A4) — **required before any participant-facing use**

### Next — make it trustworthy
- [ ] Distributed rate limiting and provider cost caps/alerts (gap A2)
- [ ] Resource navigation wired to the verified Track 1 directory (Phase B data) — the companion invents nothing
- [ ] Persistent, plain-language "talk to a person" path on every companion screen

### Later — accounts and memory (only after Track 1 Phase D gates pass)
- [ ] Authentication; companion profile persistence, separate from nonprofit records
- [ ] Transparent, user-controlled memory: inspect / edit / delete, with retention rules approved first
- [ ] Guided learning paths and goal tools under the companion experience standard
- [ ] Voice and richer animation only after core text interaction is reliable

## Standing constraints

- Essential services never depend on the companion, an account, or data disclosure.
- No participant data is collected before its governance, consent, security, and retention requirements are approved and implemented.
- Nothing here claims legal status, funding, partnerships, or service availability that has not been verified.
