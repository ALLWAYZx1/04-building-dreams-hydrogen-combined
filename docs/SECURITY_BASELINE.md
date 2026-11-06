# PREZZURE / Building Dreams Security Baseline

This is a practical baseline, not a certification or a guarantee that an application is secure. Use it as a checklist and update it as the project gains authentication, APIs, integrations, and user data.

## Current scope

The current PREZZURE experience is a front-end prototype. Account creation, persistent companion memory, live AI conversations, and user-data storage have not yet been implemented. Security requirements must be in place before those capabilities are released.

## Priority 0: Protect the accounts that control the project

- Turn on phishing-resistant multifactor authentication (passkeys or security keys where available) for the primary email, GitHub, Vercel, domain registrar, and payment accounts.
- Use a password manager and unique passwords. Protect the password-manager account with MFA too.
- Review account sessions, authorized OAuth applications, GitHub personal access tokens, deploy integrations, and collaborators. Remove anything unrecognized or no longer needed.
- Keep account recovery codes somewhere secure and offline. Confirm that recovery email and phone details are current.
- Turn on security/login alerts where available. Never share verification codes or approve an unexpected login prompt.

## Priority 1: Protect code and releases

- Keep the repository private unless there is a deliberate, reviewed reason to make it public.
- Require pull requests for changes to the production branch, and require build/test checks before merge where plan and tooling support it.
- Enable available secret scanning, push protection, and dependency/security alerts.
- Keep a lockfile and use reproducible dependency versions. Avoid floating dependencies such as `latest` for application releases; review upgrades in a branch before production.
- Use separate Preview and Production environments. Never let an experimental preview change production data.
- Review each pull request and deployment diff. Keep a known-good deployment available for rollback.

## Priority 2: Handle secrets correctly

- Never commit API secrets, private keys, session-signing keys, database passwords, payment secrets, or access tokens.
- Keep secrets in the host's encrypted environment-variable store or a dedicated secret manager. Separate Preview and Production values and grant each environment only what it needs.
- Never expose secret values in browser code, HTML, logs, screenshots, issue reports, or chat messages. In Next.js, variables prefixed with `NEXT_PUBLIC_` are intended for the browser and must be treated as public.
- If a secret may have been exposed, revoke/rotate it immediately, inspect audit logs, and update every environment that used it. Deleting the visible text alone does not invalidate a leaked key.
- Use publishable/client keys only when designed for public use and protected by server-side authorization or database policies.

## Priority 3: Before storing companion data

- Choose an authentication library/provider instead of inventing password/session handling.
- Enforce authorization on the server and at the database, not just by hiding buttons in the UI.
- If using Supabase/Postgres, enable Row Level Security on every exposed table and write policies that ensure a user can only read or change their own rows. Test policies with at least two separate test accounts.
- Keep service-role or other privileged keys server-side only. They must never be shipped to the browser.
- Collect the minimum information needed. Make memory visible, editable, exportable, and deletable by its owner; explain what is retained and why.
- Add data deletion/retention rules and a secure process for account recovery and account deletion.
- Treat any user-uploaded content, links, emails, and external tool output as untrusted input.

## Priority 4: Secure APIs and integrations

- Check authorization for every protected API route and every action that changes data.
- Validate inputs on the server; set length/type limits and safe file-upload constraints.
- Apply rate limits and abuse controls to signup, login, AI generation, email sending, and expensive integrations.
- Keep provider credentials scoped to the minimum permissions and use separate credentials for development and production.
- Use OAuth scopes only as broad as needed. Review connected-app permissions regularly.
- Verify webhook signatures and timestamps before acting on events. Make webhook handlers idempotent so retries do not duplicate actions.
- Require explicit user approval before an AI companion sends messages, spends money, publishes content, changes account settings, or performs other consequential actions.

## Priority 5: Monitor and recover

- Keep deployment/build logs and account audit events available, while redacting tokens, passwords, and personal information.
- Set alerts for unexpected sign-ins, permission changes, failed login spikes, unusual usage/cost spikes, and repeated application errors.
- Maintain backups of databases and essential project documents. Verify that a restore actually works.
- Document rollback and recovery steps before launch. Keep an incident contact and a place to record timeline, impact, and actions.
- Patch supported runtimes and dependencies routinely. Investigate security advisories before upgrading, and test after upgrades.
- Test authorization and data-isolation boundaries before each major release.

## Sharing and public presence

- Share public-facing pages intentionally; do not publish private deployment bypass links, admin URLs, secrets, private screenshots, or unredacted logs.
- Public pages can be copied or scraped. Avoid exposing private roadmap details or customer information in HTML, metadata, source maps, or client bundles.
- Do not assume that a bot visit, a strange comment, or social media attention proves a targeted attack. Check access logs and account alerts for verifiable indicators before drawing conclusions.

## Release gate

Do not launch user accounts or store real companion memories until these are complete:

- [ ] MFA and recovery have been checked for the core accounts.
- [ ] Secrets are stored outside source control and scanned before merges.
- [ ] Dependencies are locked and upgraded through review.
- [ ] Authentication and server/database authorization have been tested.
- [ ] Data isolation has passed tests with two separate accounts.
- [ ] Abuse limits, cost caps/alerts, logging, backups, and restore steps are ready.
- [ ] Privacy notice, retention, export, and deletion flows match actual behavior.
- [ ] A rollback plan has been tested.

## Sources to recheck

- GitHub rulesets: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets
- Vercel Deployment Protection: https://vercel.com/docs/deployment-protection
- Next.js authentication guidance: https://nextjs.org/docs/app/guides/authentication
- Next.js server/client boundaries: https://nextjs.org/docs/app/getting-started/server-and-client-components
- Supabase API keys: https://supabase.com/docs/guides/getting-started/api-keys
- Supabase Row Level Security: https://supabase.com/docs/guides/database/postgres/row-level-security
- CISA Secure Our World: https://www.cisa.gov/secure-our-world
