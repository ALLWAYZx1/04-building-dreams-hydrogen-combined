# PREZZURE AI Companion Onboarding

PREZZURE AI is the companion technology of **Building Dreams**, the parent nonprofit. This onboarding serves the Building Dreams mission under the boundaries in [PRIVACY_AND_PARTICIPANT_PROTECTION.md](PRIVACY_AND_PARTICIPANT_PROTECTION.md): participation is always optional, and no service ever depends on it.

## Purpose

The first sign-up interaction is a meeting, not a form. A single pixel appears and introduces itself as the user's PREZZURE companion. The companion guides the user through a small number of choices before account creation is connected.

## Experience sequence

1. **Meet the pixel** — “Hi! I'm your PREZZURE companion. I'll help you explore your ideas and turn them into something real. First things first… what should we call me?”
2. **Name the companion** — the user chooses the companion's name and may provide a preferred name.
3. **Choose a first form** — pick a palette and a starting personality vibe.
4. **Meet the companion** — preview the name, palette, and personality in a slightly more developed pixel character.
5. **Continue to sign up** — next implementation step connects authentication and securely persists the companion profile.

## Prototype status

The current page implements steps 1–4 as client-side UI state. Step 5 explains that account creation and profile persistence still need to be connected. It does not create an account, send form information to a server, or save a profile.

## Interaction and accessibility

- All onboarding choices can be made with standard buttons and inputs.
- Selected palettes and personality options expose their selected state accessibly.
- Setup progress is exposed as a progress bar.
- The pixel animation respects reduced-motion preferences.
- The page is responsive and does not require a voice interface or 3D rendering.

## Personalization and growth model

Avatar appearance, companion name, personality preferences, saved memories, conversations, skills, and the underlying AI model are separate concepts. Visual growth should reflect user choices or meaningful milestones, not the collection of more personal data. Memories need controls to inspect, edit, and delete them once persistence is implemented.

## Next technical steps

1. Connect Supabase authentication to the existing onboarding.
2. Store the user's companion profile separately from conversation history and memories.
3. Add explicit privacy and memory preferences before saving personalization.
4. Build server-side AI calls; do not expose provider API keys to the browser.
5. Add real chat, then memory controls, then optional tools and skills.
6. Test the entire flow on mobile, desktop, keyboard navigation, and reduced-motion settings.

