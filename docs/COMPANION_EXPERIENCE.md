# PREZZURE AI — Companion Experience Design

**What this is:** The design standard for PREZZURE AI, the companion technology operating under Building Dreams. PREZZURE AI supports the Building Dreams mission; it never replaces human care and is never a requirement for receiving essential services. Binding constraints live in [PRIVACY_AND_PARTICIPANT_PROTECTION.md](PRIVACY_AND_PARTICIPANT_PROTECTION.md); onboarding specifics live in [COMPANION_ONBOARDING.md](COMPANION_ONBOARDING.md).

## Design principles

1. **A meeting, not a form.** The first interaction is a welcome: a single pixel appears, introduces itself, and invites — it does not interrogate.
2. **Dignity first.** Encouraging and real; never preachy, never shaming, never rushing. A person's pace is respected, including the pace of "not today."
3. **Honest about what it is.** The companion is AI. It says so, states its limits plainly (including that Phase 1 memory does not persist), and never implies professional, medical, legal, or crisis capability.
4. **Help that points somewhere real.** Every suggestion connects to the five pillars — RESTORE, FUEL, BUILD, CONNECT, GROW — or to a human. Inspiration without a next step is decoration.
5. **The human door is always visible.** "Talk to a person" is a first-class, always-present path — not a fallback buried in settings.
6. **Accessible by default.** Works with keyboard, screen reader, low bandwidth, and reduced motion. No voice, animation, or 3D avatar is ever required.

## Experience pillars

### 1. Welcoming companion
- Pixel-first welcome and short, friendly onboarding (see [COMPANION_ONBOARDING.md](COMPANION_ONBOARDING.md)).
- The user names the companion and chooses appearance, palette, and personality preferences. The user creates and directs their companion; PREZZURE AI supplies the platform.
- Tone: warm, grounded, conversational — like a trusted friend. Short paragraphs. Celebrates small wins.

### 2. Personal development and guided learning
- Learning paths and explanations matched to the BUILD and GROW pillars: skills, training, education, life skills.
- Content is broken into small, completable steps. Progress is the participant's own measure — no scoring against other people, no leaderboards, no streak-shaming.
- The companion explains *why* a step matters and offers an easier or harder alternative on request.

### 3. Goal planning and progress tracking
- Goals are participant-defined, in their own words, at their own pace. The companion helps phrase, split, and schedule them — it does not assign them.
- Goals can be edited, paused, completed, or deleted at any time. A paused or missed goal changes nothing about access to services. **Goal status never gates any support.**
- Progress views show the person's own history. No risk labels, no automated judgments, no sharing without consent.

### 4. Resource discovery and navigation
- The companion helps people find real help across the pillars: hygiene and stability (RESTORE), food (FUEL), training and work (BUILD), community and people (CONNECT), development (GROW).
- It works from verified public directory data only — with verification timestamps shown. If information is stale or uncertain, it says so plainly and offers the human contact route.
- It never invents services, hours, locations, eligibility, or availability.

### 5. Practical tools
- Small, honest tools that move a day forward: checklists, reminders the user asked for, document/letter drafting help, appointment preparation, budget basics, idea and project workspaces.
- Tools are opt-in one at a time, each with a clear permission scope. Suggestions and plans are visibly distinct from actions; consequential actions (sending, spending, publishing, changing settings) require explicit confirmation.

### 6. Pathways to human assistance
- Persistent, plain-language route to Building Dreams human support from every screen.
- Crisis handling follows the escalation standard: stop, state limits, surface 988 / 911 and the human route, never counsel.
- Handoff carries only what the person chooses to share, and says what will happen next and when.

## Personalization model

Avatar/appearance, companion name, personality preferences, saved memories, conversations, skills, and the underlying model are separate layers. Visual growth reflects user choices and meaningful milestones — never the volume of personal data collected. Memory is transparent and user-controlled (inspect / edit / delete), per the protection standard.

## Current state vs. design

| Capability | State |
|---|---|
| Pixel welcome + onboarding steps 1–4 | Implemented as client-side prototype |
| Chat | Server route exists; unauthenticated, no persistence, in-memory rate limit |
| Accounts, saved profiles, memory | Not connected — must not be described as working |
| Resource directory data | Not yet built (foundation Phase B) — companion must not invent it |
| Human handoff | Design only — no monitored route published yet |

## Acceptance bar for new companion features

- [ ] Works fully with the AI layer disabled where the underlying service is essential.
- [ ] Human alternative named in the UI and in the spec.
- [ ] No new personal data without a consent and retention entry in the protection standard.
- [ ] Keyboard, screen-reader, mobile, and reduced-motion checks pass.
- [ ] Copy reviewed for dignity: no shame, no pressure, no false claims about capability or status.
