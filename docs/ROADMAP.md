# Building Dreams roadmap

**Last reviewed:** 2026-12-18  
**Parent program:** Building Dreams  
**Companion technology:** PREZZURE AI, operating under Building Dreams

Two tracks, one boundary: **the human-centered nonprofit platform leads; PREZZURE AI supports and never gates essential help.**

This roadmap records current evidence and the next responsible steps. It is not a promise that services, funding, partnerships, or a physical center already exist.

## Current public truth

- The Building Dreams website is live at https://www.buildingdreams.life.
- The app is served by Render from `combined/`; see [DEPLOY.md](../DEPLOY.md) for current hosting receipts and cold-start behavior.
- The public site describes the program and the five pillars: **RESTORE · FUEL · BUILD · CONNECT · GROW**.
- The physical Reset Center is a concept in development. It is **not open**, has no confirmed location, and has no published hours.
- Building Dreams is **not incorporated**, has **no established funding**, and has no established donation channel. Do not imply EIN, 501(c)(3), active services, confirmed partners, or an operating pilot.
- PREZZURE AI is an optional public prototype under Building Dreams. It is not a crisis service, professional service, eligibility engine, or intake system.
- Essential support must never depend on AI, account creation, data disclosure, belief, or goal completion.

## Track 1 — Building Dreams platform

### Phase A — foundation and safe public presence

**Status: Core repository and public-site foundation implemented; operational hardening remains open.**

- [x] Establish the Building Dreams repository map and canonical application tree in `combined/`.
- [x] Define Building Dreams as parent and PREZZURE AI as its optional companion.
- [x] Define RESTORE · FUEL · BUILD · CONNECT · GROW.
- [x] Publish the current program concept with honest status language: no incorporation, funding, donation setup, or open center.
- [x] Establish Render deployment from `combined/` and document the Render/Railway distinction.
- [x] Commit the Node 24 runtime, lockfile, test scripts, and GitHub Actions validation workflow.
- [x] Add the global 911 / 988 / Text 988 / human-contact strip and offline help page.
- [x] Implement a server-side crisis gate with automated representative tests.
- [ ] Configure and verify GitHub branch protection and required checks (gap H6).
- [ ] Decide how to address Render Free cold starts before any high-traffic public campaign (gap H1).
- [ ] Add a safe health-check path and monitoring/alerts (gaps H2–H3).
- [ ] Record full accessibility and low-bandwidth acceptance testing (gaps P2 and P4).

### Phase B — verified public resource directory

**Status: Not started. The current homepage is a program overview, not a service directory.**

- [ ] Gather a small, locally relevant resource set from primary sources.
- [ ] Record source, service owner, eligibility/access wording, phone or URL, hours, location, and last-verified timestamp for each entry.
- [ ] Display stale-data warnings and remove or flag resources that cannot be reverified.
- [ ] Organize resources under RESTORE, FUEL, BUILD, CONNECT, and GROW where appropriate.
- [ ] Keep the directory usable without sign-in, AI, or personal-data disclosure.
- [ ] Test keyboard, screen-reader, mobile, and low-bandwidth use before release.

**Gate:** no resource is published as available until its details and verification date are confirmed. Never invent hours, locations, services, or partner availability.

### Phase C — human support workflow

**Status: Not started. No staffed service queue or monitored escalation workflow is established.**

- [ ] Confirm a real human contact owner, coverage hours, response expectations, and after-hours behavior.
- [ ] Design the minimum possible service-request flow only after the organization has an approved operating process.
- [ ] Collect only a service need and safe contact preference if truly necessary.
- [ ] Create a restricted staff queue with assignment, status, and follow-up ownership.
- [ ] Record audit events for sensitive staff actions.
- [ ] Preserve a human path at every step; do not use PREZZURE as the service operator.

**Gate:** no intake form or promise of follow-up until staffing, safeguarding, consent, privacy, and response operations are approved.

### Phase D — optional accounts and participant tools

**Status: Not started. No participant database or account system is connected.**

- [ ] Confirm the backend and approve the data model before creating tables.
- [ ] Approve role/permission matrix, consent language, retention periods, export, and deletion.
- [ ] Add participant-owned goals and preferences only if they are genuinely useful and optional.
- [ ] Enforce authorization server-side and at the database layer.
- [ ] Prove cross-user, cross-partner, privilege-escalation, and revoked-access isolation with tests.
- [ ] Demonstrate backup and restore before storing participant records.

**Gate:** no participant records before governance, consent, authorization, retention, deletion, backup, and audit controls are implemented and tested.

### Phase E — pilot readiness

**Status: Blocked by organizational and operational decisions. No pilot is represented as open.**

- [ ] Confirm legal structure or fiscal sponsor, jurisdiction, board/oversight, insurance, and funding.
- [ ] Confirm location, facility requirements, permits, safeguarding, and operating budget.
- [ ] Establish real service partners and verify the resources they will provide.
- [ ] Define staff/volunteer roles, training, coverage, and incident response.
- [ ] Complete privacy, security, accessibility, mobile, and usability testing.
- [ ] Conduct supervised testing with informed consent.
- [ ] Record a documented go/no-go decision before any pilot is announced.

## Track 2 — PREZZURE AI companion under Building Dreams

### Current state — public prototype

- [x] Companion UI is available at `/prezzure-ai`.
- [x] Server-side chat endpoint uses the OpenAI API when an owner-provisioned key is available.
- [x] Missing provider configuration or provider failure returns an honest unavailable response with human-help options; it does not invent a model reply.
- [x] Crisis gate stops normal assistant flow for representative self-harm, emergency, and minor-safety signals.
- [x] For a mental-health crisis, the response surfaces **988 first** (call or text). For immediate danger or urgent medical emergencies, it directs to **911**.
- [x] Immigration, visa, and documentation details are rejected before provider forwarding.
- [x] Conversation state is transient; Building Dreams does not create participant records from chat.
- [ ] Obtain qualified independent review of crisis detection and its language limitations (gap A1).
- [ ] Add a request-byte limit before JSON parsing (gap A3).
- [ ] Replace in-memory rate limiting with a distributed control before scale (gap A2).
- [ ] Add provider spend caps, budget alerts, and an incident procedure (gap A4).
- [ ] Define a real human escalation owner and coverage before any workflow relies on follow-up (gap A5).

### Later — only after Track 1 gates pass

- [ ] Resource navigation may use only the verified Track 1 directory.
- [ ] Optional accounts or memory require separate consent and approved retention/deletion rules.
- [ ] Any participant-data sharing with an AI provider requires a separate privacy review and explicit consent.
- [ ] Voice, animation, and richer personalization come after reliable, accessible text interaction.
- [ ] PREZZURE never decides eligibility, priority, or access to essential support.

## Standing doctrine

1. **People first. Technology optional.** Essential services work if PREZZURE is absent or disabled.
2. **988 first for mental-health crisis.** Call or text 988. Use 911 for immediate danger or urgent medical emergencies.
3. **Human help is not a bot feature.** Do not imply a staffed response until an owner, coverage, and escalation process are real.
4. **No false status.** No incorporation, funding, donations, open center, live pilot, partner, service availability, or outcome claim without evidence.
5. **Privacy before features.** Collect nothing that lacks a defined purpose, consent, authorization, retention rule, and deletion path.
6. **Smallest honest release.** Ship verified capability, not simulated services, invented metrics, or roadmap items presented as current.

## Phase gates

A phase advances only when its acceptance evidence is recorded in the gap register and ALLWAYZ approves the release decision. A successful build alone does not authorize a public pilot, participant-data collection, paid infrastructure, or a production deploy.
