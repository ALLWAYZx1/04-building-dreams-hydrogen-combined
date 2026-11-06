# Privacy, Consent, Security, and Participant Protection

**Scope:** Building Dreams (nonprofit services) and PREZZURE AI (its companion technology). These requirements are architectural, not aspirational: a feature that cannot meet them does not ship.

**Status:** Requirements standard. Implementation is partial — the current prototype collects no participant records and stores no companion data. Each section notes what must be true before the related capability launches. Open governance decisions (retention periods, approved contact channels, named owners) are tracked in the foundation document and the [gap register](GAP_REGISTER.md); they are not decided here by default.

## 1. Mandatory people-protection rules

1. **Essential services never depend on AI access.** Food, hygiene, and referral support must never depend on account creation, AI use, personal-data disclosure, belief, goal completion, or progress level.
2. **No disclosure pressure.** Never pressure people to disclose sensitive personal information. Ask only for the minimum a specific service truly needs, and say why.
3. **AI is not a professional service.** AI responses are not medical, legal, or crisis services, and must never be presented as such.
4. **Human alternatives always.** Every essential and AI-supported workflow has a human path, visible without hunting for it.
5. **No sensitive storage without governance.** Do not store sensitive participant information without approved governance, security, consent, and retention policies already in place.
6. **Privacy is a core architectural requirement**, not a policy page added later.

## 2. Consent

- Participation in goal-setting, mentorship, follow-up, accounts, and any AI feature is voluntary and opt-in.
- Consent is specific: separate, plain-language consent for (a) receiving a service, (b) creating an account, (c) saving goals or preferences, (d) any future AI data sharing. One blanket "agree" does not cover all four.
- Consent can be withdrawn as easily as it was given. Withdrawal never reduces access to essential services.
- Setbacks, declined consent, or deleted accounts never remove access to essential support.
- No identifiable participant information is sent to PREZZURE AI or another AI provider in the initial MVP. Any future change requires its own consent flow, privacy notice, and governance approval.
- Supervised usability testing happens only with informed consent.

## 3. Data ownership and control

- Participants own their information. Building Dreams holds it in trust for the stated purpose only.
- People can see what is held about them, correct it, export it, and request deletion through a clear, human-reachable route.
- Companion memory is user-controlled: inspect, edit, and delete individual items; nothing is saved silently or "to improve the experience" without an explicit, understandable choice.
- Adding data never retrains a model by implication, and users are never told they "trained" a companion when they did not.
- Data is never sold, and never used for advertising profiles.

## 4. Data minimization and prohibited collection

- Collect the minimum information needed for a specific, named purpose.
- Avoid collecting diagnoses, immigration status, detailed case histories, or similar sensitive details unless a qualified, approved service workflow truly requires them.
- Do not place sensitive case narratives in general-purpose text fields.
- No automated scoring, risk labels, or AI decisions about eligibility, priority, or access — ever.
- Public operational data (services, hours, locations, availability) is kept strictly separate from restricted participant data, in schema and in access rules.

## 5. Security requirements

Full checklist: [SECURITY_BASELINE.md](SECURITY_BASELINE.md). The non-negotiables:

- Authorization is enforced server-side and in the database (Row Level Security if Supabase is confirmed). Hiding a UI element is not access control.
- Default-deny on all restricted tables; role access is scoped (participant / volunteer / partner / staff / administrator) exactly as defined in the foundation document.
- Secrets live outside source control, scoped per environment; privileged (service-role) keys never reach the browser.
- Audit events record sensitive administrative actions — actor, action, target, timestamp — without logging passwords, tokens, or unnecessary participant details.
- Isolated-data behavior is proven by tests (cross-user, cross-partner, privilege-escalation, revoked-access) before any participant record is stored.
- Backups exist and a restore is demonstrated before pilot use.
- Vulnerabilities are reported through the process in [SECURITY.md](../SECURITY.md) — privately, never in public issues.

## 6. Retention and deletion

- Retention periods per data class must be **approved and written down before collection begins**. Until then, the default is: collect nothing that needs a retention rule.
- Every stored class needs a named deletion path (who can delete, how, and how completion is verified).
- Deletion requests are honored through a human-reachable route with a stated response timeframe once operations exist; the timeframe is a governance decision, not an engineering default.
- Audit events retain the minimum needed for accountability and exclude secrets and unnecessary participant detail by design.
- Expired data is deleted on schedule, not "eventually." Retention compliance is reviewed before each pilot phase.

## 7. Escalation and crisis boundaries

- The companion is not a crisis service. If a person expresses intent to harm themselves or others, or describes an emergency, the response must:
  1. Stop the normal flow.
  2. State plainly that the AI cannot help with this and is not a crisis service.
  3. Surface human help immediately — in the United States, **988** (Suicide and Crisis Lifeline, call or text) and **911** for emergencies — plus the Building Dreams human contact route when one is published.
  4. Never attempt counseling, assessment, or follow-up monitoring.
- Any request the AI cannot safely or competently handle routes to a human. "Talk to a person" is always available, always honored, and never penalized.
- Staff escalation paths (who receives an escalation, expected response window, after-hours behavior) must be defined by governance before the companion or intake workflows operate with real participants. Until then, the product must not imply a monitored inbox exists.
- AI output that could affect a person's support is reviewed by a human before it is acted on. There is no fully automated participant-impacting action.

## 8. Accessibility and dignity

- Interactions are respectful and dignity-first: plain language, no shame mechanics, no dark patterns, no engagement traps.
- Keyboard navigation, screen-reader support, mobile and low-bandwidth usability, and reduced-motion preferences are release requirements, not enhancements (see the acceptance checklist in the foundation document).
- A usable experience must exist without voice, animation, or a 3D avatar.

## 9. Review

This standard is reviewed whenever a new data class, integration, or participant-facing workflow is proposed, and at every pilot phase gate. Changes require the same approval as any production-affecting decision: ALLWAYZ's explicit sign-off.
