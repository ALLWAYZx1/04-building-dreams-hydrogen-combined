# Building Dreams + PREZZURE AI

This repository contains the combined Hydrogen application in `combined/`. The repository-root package is a historical scaffold and is not the application build target.

## Production runtime

- Public site: `https://www.buildingdreams.life`
- Hosting: Railway
- Service port: `8080`
- Start command: `npm start` from `combined/`
- Runtime entry: `combined/server.mjs`
- Node runtime: 24.x

Do not switch hosting, change domains, or alter the production service as part of ordinary development. Railway deploys from `main` only after explicit release approval.

## Routes

- `/` — Building Dreams public front door and five pillars: RESTORE, FUEL, BUILD, CONNECT, GROW.
- `/prezzure-ai` — PREZZURE AI companion.
- `/prezzure` — permanent redirect to `/prezzure-ai`.
- `/api/chat` — server-side companion endpoint.

Retired original routes are not registered in the served route tree.

## Companion configuration

- `OPENAI_API_KEY` is read only from the server environment. SOUNDWAVE provisions it directly in Railway Variables. Never place a credential in source, commits, pull requests, or chat.
- `OPENAI_MODEL` is optional and defaults to `gpt-4.1-mini`.
- If the key is absent or the provider is unavailable, the endpoint returns an honest error and human-support route. It never fabricates a reply.
- Conversation state exists only in the active browser session and request handling. Building Dreams does not create participant records from chat.
- Immigration, visa, and documentation-related messages are blocked in the browser and rejected again by the server before provider forwarding. Rejected content is cleared from the active chat history. The companion must never ask for this information.

## Protection requirements

The root layout displays 911, Call 988, Text 988, and human contact on every route. PREZZURE is an AI companion, not medical, legal, or crisis care. Essential help never depends on using AI. Never add participant records or sensitive-data collection without a separately approved privacy and governance design.

## Verification

Run all commands from `combined/` with Node 24:

```sh
npm ci
npm run typecheck
npm run build
npm test
```

A successful build is not render verification. Check all served routes at 390×844 and desktop before a release. Do not merge or deploy until PREZZURE QA and SOUNDWAVE approval.
