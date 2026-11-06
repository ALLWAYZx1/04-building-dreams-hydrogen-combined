# Architecture — Building Dreams and PREZZURE AI

## Organizational structure (canonical)

```text
Building Dreams — parent nonprofit
├── Mission, programs, community services, and human support
├── Five pillars: RESTORE · FUEL · BUILD · CONNECT · GROW
└── PREZZURE AI — companion technology operating under Building Dreams
    ├── Welcoming companion experience
    ├── Personal development and guided learning
    ├── Goal planning and progress tracking
    ├── Resource discovery and navigation
    ├── Practical tools
    └── Pathways to human assistance
```

PREZZURE AI is **not** a separate parent organization and **not** an unrelated product. It is the technology layer of Building Dreams. It does not live inside any commerce theme or store product.

## Boundaries

Three domains, kept distinct in code, data, and copy:

| Domain | Owns | Never does |
|---|---|---|
| **Nonprofit services** (Building Dreams) | Service directory, hours, availability, referrals, human support workflows | Gate any essential service behind an account, AI use, or data disclosure |
| **AI functionality** (PREZZURE AI) | Companion conversation, learning support, goal tools, resource navigation help | Decide eligibility, priority, or access; provide medical, legal, or crisis services; act without a human alternative |
| **Human support** | Staff/volunteer assistance, escalation handling, safeguarding, every final decision about a person's support | Delegate judgment about a person to an automated system |

Rules that enforce the boundary:

- Essential services must function with the AI layer entirely absent or disabled.
- No automated scoring, risk labels, or AI decisions determine eligibility, priority, or access to support.
- Identifiable participant information is not sent to an AI provider in the initial MVP.
- Every AI-supported workflow names its human alternative and escalation path.
- The AI must identify itself as AI, state its limits plainly, and hand off to a human on request or on any crisis signal (see [PRIVACY_AND_PARTICIPANT_PROTECTION.md](PRIVACY_AND_PARTICIPANT_PROTECTION.md)).

## System layers (current codebase)

```text
Building Dreams platform
├── Public web experience (app/)
│   ├── /            Building Dreams homepage — mission, pillars, pilot framing
│   └── /prezzure    PREZZURE AI companion — pixel-first onboarding + chat (prototype)
├── Companion API (app/api/chat)
│   └── Server-side model call (Gemini); key never exposed to the browser
├── Platform services
│   ├── Vercel      → deployment
│   ├── GitHub      → source control
│   ├── Gemini API  → companion intelligence (server-side only)
│   └── Supabase    → planned auth / database / storage (not yet connected)
└── Future nonprofit platform (per foundation doc phases)
    ├── Public resource directory (organizations, services, locations, hours, availability)
    ├── Restricted staff workflows (service requests, follow-up tasks, audit events)
    └── Optional participant tools (participant-owned goals and preferences)
```

## Core data concepts

**Nonprofit platform** (from the foundation document — smallest useful schema, default-deny):

- **Public operational data** — organizations, services, locations, service hours, resource availability, referrals directory. Publishable; carries verification timestamps.
- **Restricted operational data** — profiles (minimal), service requests, follow-up tasks, goals (participant-owned, never scored), volunteer assignments, partner memberships, audit events. Server-side and database-enforced authorization (Row Level Security if Supabase is confirmed). Default-deny.

**Companion** (kept separate from nonprofit records):

- **User** — account identity and preferences (only if/when accounts are connected).
- **Companion profile** — name, avatar configuration, voice selection, personality settings. User-owned customization.
- **Memory item** — a specific saved detail with provenance, visibility, and user controls (inspect / edit / delete). Never collected as a reward loop.
- **Conversation** — chat history governed by retention and privacy controls. Phase 1: no persistence; state lives in the client session only.
- **Skill / integration permission** — the capability granted and the exact scope the user approved. Integrations are opt-in and permissioned.
- **Project** — user-created idea, blueprint, tasks, and outputs.
- **Milestone** — progress events that may unlock optional visual customization. Visual growth reflects choices and milestones, not volume of personal data.

Profile configuration stays separate from memory, conversation history, and the model provider, so a user can change the companion's look or a supported model without rebuilding their identity.

## Current state — honest labels

- The companion onboarding (steps 1–4) is client-side UI state only: no account is created, nothing is sent to a server, no profile is saved.
- The chat route is unauthenticated, stores nothing, and rate-limits in process memory (resets per instance — not a public-launch control).
- Authentication, persistent memory, model switching, voice, and external actions are **not** production-ready and must not be described as such.
- No Supabase project or schema is confirmed yet. Do not migrate or invent one.

## Guardrails

- Never expose API keys in client code; secrets live in environment variables or managed secret storage.
- Distinguish planning from execution. Destructive, financial, or externally visible actions require explicit confirmation.
- Store only useful, user-approved information. Give users understandable memory controls and deletion paths.
- Provide a usable experience without voice, animation, or a 3D avatar; respect reduced-motion preferences.
- Prefer existing data and components before creating duplicates. Keep modules small enough that future capabilities do not require rewriting the core.
- Full security requirements: [SECURITY_BASELINE.md](SECURITY_BASELINE.md). Privacy, consent, retention, and escalation requirements: [PRIVACY_AND_PARTICIPANT_PROTECTION.md](PRIVACY_AND_PARTICIPANT_PROTECTION.md). Known gaps: [GAP_REGISTER.md](GAP_REGISTER.md).

## Future layers (roadmap, not commitments)

- Public resource directory MVP (foundation Phase B) before any participant-data features.
- Companion: authentication, persistent user-controlled memory, guided learning paths, resource navigation.
- Animated expressions and voice conversation, only after core text interaction is reliable.
- Specialized agents and workflow automation under the same boundary rules.
