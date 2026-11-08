# Building Dreams — combined public prototype

Isolated app for a NEW Vercel project (`building-dreams-combined`), Root Directory `combined`.
Both original projects, main branches, and the existing root application are preserved.

## Source provenance
- Hydrogen public pages/styles: building-dreams-hydrogen at 3e47b2e54e3b29a3851f7e593a792587f8a68a2e.
- Original Next.js pages/chat: Building-Dreams at 31fdba6260eb5214266395a95d3be7c9eaa0f7b9.
- Build scaffold/lockfile: that original repository's hydrogen directory.

## Routes
- `/`, `/prezzure`: Hydrogen public homepage and companion preview.
- `/original`, `/original/prezzure`: original Next.js views adapted to React Router.
- `/prezzure/chat`, `/api/chat`: session-only companion interface with guarded OpenAI responses when configured and mock fallback when the key is absent.

OpenAI chat completions are used only when the optional server-side `OPENAI_API_KEY` is present. If it is absent, the route retains the mock reply behavior. Provider errors and timeouts also fall back to mock replies. The A4 crisis layer short-circuits before any provider call. This preview is NOT approved for participant-facing use; independent privacy review, multilingual coverage, resource verification, accessibility checks, offline testing, and ALLWAYZ approval remain release gates. Do not enter sensitive information. Essential support never requires using AI.

## Verification
Node 24: `npm ci`, `npm run typecheck`, `npm run build`, `npm test`.
Tests exercise the actual production Node adapter and built SSR bundle over localhost HTTP.
Unused Oxygen emulation/file-route tooling is omitted from this Node-only app; npm audit reports zero known vulnerabilities for its locked dependency tree.

## Release and rollback
Do not move buildingdreams.life until the NEW project's preview has been verified and a separate
cutover approval obtained. Move project-domain configuration atomically; do not delete it first.
Rollback by moving the domain back to building-dreams-m98f. Neither original project's source
or deployments need to be deleted. Existing www redirect behavior should be preserved.


## Companion environment
- `OPENAI_API_KEY` is optional and server-side only. Leave it absent for mock replies.
- `OPENAI_MODEL` is optional and server-side only; defaults to `gpt-4.1-mini`.
- `GEMINI_API_KEY`, `GEMINI_MODEL`, and `CHAT_MOCK` are retired names. They are dead configuration and are not read or wired by this app.
