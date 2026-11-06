# Building Dreams Nonprofit Foundation

**Status:** Working foundation draft  
**Purpose:** Define the nonprofit service platform before implementation.  
**Source of truth:** Building Dreams mission and recovered Structured Reset System blueprint.  
**Boundary:** Building Dreams is the parent nonprofit. PREZZURE AI is its companion technology, operating under Building Dreams and governed by it. Any PREZZURE AI feature must be optional, separately consented to, and unnecessary for receiving services.

## 1. Mission and service model

Building Dreams helps people rebuild their lives through structure, dignity, and accountability. Basic needs are paired with consistent routines, personal responsibility, hope, and practical community connections.

The five public service pillars are:

- **Restore:** showers, laundry, hygiene supplies, personal care, and clean clothing.
- **Fuel:** meals, food support, nutrition resources, and hydration.
- **Build:** workforce preparation, skills, training, education, and employment referrals.
- **Connect:** community organizations, volunteers, partner services, and human assistance.
- **Grow:** participant-defined goals, life skills, mentorship, and personal development.

The original operating method remains useful as an internal program frame: **LOCK IN → RESET → FUEL → BUILD → REPEAT.** It is not an eligibility test or a condition of receiving help.

## 2. Non-negotiable service safeguards

1. Essential food, hygiene, and referral support must never depend on account creation, AI use, personal-data disclosure, belief, goal completion, or progress level.
2. Participation in goal-setting, mentorship, fitness, and follow-up is voluntary.
3. Participants define their own goals and pace. Setbacks do not remove access to services.
4. Offer a human-assisted path for every essential workflow.
5. Collect the minimum information needed for a specific service. Avoid collecting diagnoses, immigration status, detailed case histories, or other sensitive details unless a qualified, approved service workflow truly requires them.
6. Do not use automated scoring, risk labels, or AI decisions to determine eligibility, priority, or access to essential support.
7. Do not send identifiable participant information to PREZZURE AI or another AI provider as part of the initial MVP.
8. Provide clear privacy notices, consent choices, correction/deletion request routes, and retention limits.

## 3. User roles and access boundaries

| Role | Permitted access | Explicit restrictions |
|---|---|---|
| Public visitor | Browse service directory, hours, access instructions, and public resources | No participant records |
| Participant | View public resources; optionally manage their own goals and submitted requests | Cannot view another participant's data or internal notes |
| Volunteer | View assigned shifts/tasks and only the minimum information needed to perform them | No broad participant search, case notes, or administrative settings |
| Partner | Manage only the partner's own public resource listings or referrals explicitly assigned to them | No access to unrelated partners or participant records |
| Staff | Manage assigned services, resource availability, and authorized follow-up tasks | No unrestricted access by default |
| Program administrator | Manage roles, service configuration, audit review, and operational reporting | Sensitive actions must be logged; admin access is not a license to browse records |

Authorization must be enforced server-side and in the database. Hiding a button or route in the UI is not access control.

## 4. Initial data model

Start with the smallest useful schema. Confirm the existing Supabase project and schema before creating or migrating tables.

### Public operational data
- **organizations:** name, public description, status, public contact channels.
- **services:** pillar, name, description, eligibility/access instructions (plain language), active status.
- **locations:** organization, public address or service area, accessibility notes, published status.
- **service_hours:** location/service, day, opening and closing times, exceptions.
- **resource_availability:** service/location, availability state, last verified timestamp, public update note.
- **referrals_directory:** provider, service category, public contact, referral instructions, verification date.

### Restricted operational data
- **profiles:** auth user ID, display name, preferred contact method, optional accessibility/language preferences. Avoid duplicating identity data already held by the auth provider.
- **service_requests:** requester ID where applicable, requested service, contact preference, status, assigned team, timestamps. Do not place sensitive case narratives in a general-purpose text field.
- **follow_up_tasks:** assigned staff member, request reference, due date, status, minimal operational note.
- **goals:** participant-owned goal title, optional target date, self-reported status, visibility/consent setting. No scoring.
- **volunteer_assignments:** volunteer ID, shift/task, location, status.
- **partner_memberships:** partner organization, authorized users, scoped permissions.
- **audit_events:** actor, action, target type/ID, timestamp, and minimal metadata. Never log passwords, tokens, or unnecessary participant details.

### Security requirements
- Use Supabase Auth and Postgres Row Level Security if Supabase is confirmed as the chosen backend.
- Default-deny all restricted tables.
- Enforce tenant/organization scoping for partner and staff roles.
- Test anonymous access, cross-user access, cross-partner access, privilege escalation, and revoked access.
- Keep secrets server-side. Never expose service-role keys in browser code.
- Define retention and deletion behavior before collecting participant records.
- Establish backup and restore procedures before pilot use.

## 5. Core user flows

### Public resource discovery
1. Visitor opens the site without signing in.
2. Chooses a pillar or searches by service/location.
3. Sees only verified public details: availability, hours, location/service area, accessibility, and how to get help.
4. If information is uncertain or unavailable, the UI says so plainly and provides a human contact route.

### Participant support request
1. Visitor can request help without being forced to create an account.
2. Form asks only for the service needed and a safe contact preference, if follow-up is requested.
3. Clear notice explains what is collected, who can see it, and how it will be used.
4. Request enters a restricted staff queue.
5. Staff records status and next action without unnecessary sensitive narrative.
6. Participant can receive a human response through the chosen channel.

### Staff resource update
1. Authorized staff signs in.
2. Selects only an assigned organization/location/service.
3. Updates availability and verification time.
4. Change is audit-logged.
5. Public listing reflects the new verified state.

### Optional goals and development
1. Participant chooses whether to create a goal.
2. Participant controls its wording and pace.
3. Goal can be edited, paused, completed, or deleted.
4. Goal status never changes access to essential services.

### PREZZURE AI companion (optional, under Building Dreams)
- Separate opt-in, separate privacy notice, and clear explanation of what data would be shared.
- Disabled by default.
- No participant data sharing in the first MVP.
- No AI-generated eligibility, prioritization, diagnosis, or service denial.
- Human assistance and all core services remain available without PREZZURE.

## 6. MVP delivery sequence

### Phase A — Foundation
- Confirm repository, deployment, Supabase project, and current schema.
- Approve role/permission matrix and data retention policy.
- Document screen map and API boundaries.
- Create threat model and test plan.

### Phase B — Public service directory
- Build pillar navigation and resource search.
- Add service/location/hours/availability display.
- Add verification timestamps and stale-data warnings.
- Make the experience responsive and low-bandwidth friendly.

### Phase C — Human support workflow
- Add minimal service request intake.
- Add restricted staff queue and assignment.
- Add status updates and follow-up tracking.
- Add audit events and human contact fallback.

### Phase D — Accounts and participant tools
- Add optional participant accounts.
- Add participant-owned goals and preferences.
- Enforce and test Row Level Security.
- Add account/data export or deletion workflow as appropriate.

### Phase E — Pilot readiness
- Accessibility, privacy, security, and mobile testing.
- Staff/volunteer operating procedures.
- Backup/restore test.
- Supervised usability testing with informed consent.
- Document go/no-go acceptance before public pilot.

## 7. Acceptance test checklist

- [ ] Public service directory works without sign-in.
- [ ] Essential service information is accessible without AI or account creation.
- [ ] Human help route is visible and usable.
- [ ] Public pages do not expose participant records.
- [ ] Participant A cannot read or alter Participant B's records.
- [ ] A partner cannot read another partner's records.
- [ ] A volunteer sees only assigned tasks and minimum necessary information.
- [ ] Staff permissions are scoped and server-enforced.
- [ ] Revoked users lose access immediately.
- [ ] Audit events record sensitive administrative actions without leaking secrets.
- [ ] Goals are voluntary and never gate essential support.
- [ ] PREZZURE is disabled unless separately enabled with informed consent.
- [ ] Keyboard, screen-reader, mobile, and reduced-motion checks pass.
- [ ] Backup restoration is demonstrated.
- [ ] Pilot readiness and rollback decisions are documented.

## 8. Open decisions that must remain explicit

- Pilot community, host location, and first service to launch.
- Legal structure, jurisdiction, board/governance, and tax status.
- Whether to use a fiscal/host partner before independent operation.
- Confirmed Supabase project and existing data model.
- Named staff/volunteer responsibilities and service hours.
- Funding, insurance, permits, food safety, safeguarding, and facility requirements.
- Data retention periods and approved contact channels.

Do not represent any open decision, legal status, partner, funding, location, or service availability as confirmed until verified.

## 9. Governance

- Building Dreams remains the parent nonprofit: mission, identity, and governance.
- PREZZURE AI is Building Dreams' companion technology. It operates under Building Dreams' governance, supports the mission, and never becomes a condition of receiving services.
- Build in ordered, reviewable increments on feature branches.
- Do not merge or deploy production without explicit authorization.
- Preserve existing work and avoid broad rewrites.
- Every feature must be evaluated against dignity, privacy, accessibility, and equitable service access.

