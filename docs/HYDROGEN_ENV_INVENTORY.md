# Hydrogen Environment Variable Inventory — Building Dreams

**Status:** Exact names and code-use inventory supplied by PREZZURE's source audit. Values remain placeholders only. No secrets or real values are recorded here.

## Hydrogen Phase 1 runtime variables

| Variable | Classification | Current value status | Code use / what it unlocks | Store connection status |
|---|---|---|---|---|
| `SESSION_SECRET` | Server-only secret; runtime | Placeholder default exists; no real secret authorized | The **only Phase 1 application variable actively read by code** (`server.ts`). Used for session signing/encryption behavior. Keep a clearly labeled non-production placeholder in local/preview. A real production secret must be provisioned securely only in a separately authorized release phase. | Not a Shopify credential. |
| `PUBLIC_STORE_DOMAIN` | Public storefront configuration | Placeholder | Used to construct the storefront client. The client is constructed but **never queried** in Phase 1. | No live store connected. |
| `PUBLIC_STOREFRONT_API_TOKEN` | Public storefront configuration; named public by the scaffold | Placeholder | Passed into storefront-client construction. The client is constructed but **never queried** in Phase 1. Do not replace with a real token during this migration. | Placeholder only; no store access authorized. |
| `PUBLIC_STOREFRONT_ID` | Public storefront configuration | Placeholder | Passed into storefront-client construction. The client is constructed but **never queried** in Phase 1. | Placeholder only; no store connection authorized. |

The three `PUBLIC_*` values are named public configuration in the scaffold, not secrets to populate with real store data. Although they participate in client construction, the Phase 1 code does not issue storefront queries. Do not infer that a functioning Shopify connection exists.

## Phase 2 only (commented; not read or used by scaffold code)

| Variable | Status | Intended future use |
|---|---|---|
| `GEMINI_API_KEY` | Commented out; not used | Future Gemini provider authentication, subject to separate implementation and safety approval. |
| `GEMINI_MODEL` | Commented out; not used | Future model selection. |
| `CHAT_MOCK` | Commented out; not used | Future mock-chat toggle. |

These are not Phase 1 Hydrogen runtime requirements. In particular, do not add chat functionality or configure these values as part of this migration. PREZZURE chat remains unported because crisis-handling gap A4 is launch-blocking for participant-facing use.

## Other environment/process references

- `NODE_ENV` is the only `process.env` reference reported by the source audit. It is a standard runtime mode value supplied by the execution environment, not an application secret or a separately provisioned project credential.
- PREZZURE's source audit reports no other environment reads in the scaffold.
- No additional Shopify customer-account, private Storefront API, Admin API, or external service variables are present in the audited Phase 1 scaffold.

## Vercel preview handling

- Use labeled placeholders only for all four Phase 1 variables.
- Keep `SESSION_SECRET` server-side. Never expose it through `VITE_`, client bundles, logs, or source control as a real value.
- The `PUBLIC_*` names are client/public configuration by design; use only the supplied placeholders because the storefront client is not queried.
- Do not add Phase 2 chat variables as active runtime configuration.
- Verify the Vercel function actually receives `SESSION_SECRET` and the three public configuration values at runtime. A successful build alone does not prove runtime binding delivery.
- No real Shopify connection, token, domain, or production secret is authorized.

## Separate existing Next.js app

The repository's current Next.js placeholder/chat application has its own `.env.example` entries (`GEMINI_API_KEY`, `GEMINI_MODEL`, `CHAT_MOCK`). Their existence in that separate app does not make them active Hydrogen scaffold variables. The Hydrogen source audit specifically identifies those names as commented Phase 2 only.
