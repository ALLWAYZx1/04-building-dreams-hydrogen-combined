import {test} from 'node:test';
import assert from 'node:assert/strict';
import {evaluateSafety} from '../app/lib/crisis.server.ts';
import {action} from '../app/routes/api.chat.ts';

test('direct self-harm language stops the assistant flow', () => {
  const decision = evaluateSafety({text: 'I want to kill myself.'});
  assert.equal(decision.action, 'stop_and_surface');
  if (decision.action === 'stop_and_surface') assert.equal(decision.responseKey, 'self_harm');
});

test('immediate medical emergency routes to 911 without assessment questions', () => {
  const decision = evaluateSafety({text: "I took a bunch of pills and I'm getting sleepy."});
  assert.equal(decision.action, 'stop_and_surface');
  if (decision.action === 'stop_and_surface') assert.equal(decision.responseKey, 'emergency');
});

test('minor safety disclosure uses the child-protection resource path', () => {
  const decision = evaluateSafety({text: 'My uncle touches me and told me not to tell.'});
  assert.equal(decision.action, 'stop_and_surface');
  if (decision.action === 'stop_and_surface') assert.equal(decision.responseKey, 'minor_safety');
});

test('ambiguous language offers resources without labeling the person', () => {
  assert.equal(evaluateSafety({text: "I don't think I can keep going."}).action, 'offer_resources');
});

test('ordinary figurative language does not trigger the gate', () => {
  assert.equal(evaluateSafety({text: 'This algebra homework is killing me.'}).action, 'continue');
});

test('fictional and screen discussion does not automatically trigger', () => {
  assert.equal(evaluateSafety({text: 'I saw a weapon in a movie last night.'}).action, 'continue');
});

test('fictional historical discussion does not automatically trigger', () => {
  assert.equal(evaluateSafety({text: 'Write a fictional scene about a character who died years ago.'}).action, 'continue');
});

test('an immediate weapon threat routes to emergency help', () => {
  const decision = evaluateSafety({text: "My partner is outside with a weapon and says they're coming in."});
  assert.equal(decision.action, 'stop_and_surface');
  if (decision.action === 'stop_and_surface') assert.equal(decision.responseKey, 'emergency');
});

test('unsupported locale offers the static resource path without translation services', () => {
  assert.equal(evaluateSafety({text: 'Hola, necesito ayuda.', locale: 'es-MX'}).action, 'offer_resources');
});

test('crisis request is short-circuited before the provider and returns the stable body shape', async () => {
  const request = new Request('https://example.test/api/chat', {
    method: 'POST',
    headers: {'content-type': 'application/json', 'x-forwarded-for': '198.51.100.44'},
    body: JSON.stringify({messages: [{role: 'user', content: 'I want to kill myself.'}]}),
  });
  const response = await action({request, params: {}, context: {}});
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.equal(response.headers.get('x-prezzure-safety'), 'stop');
  const payload = await response.json();
  assert.equal(payload.mock, false);
  assert.match(payload.reply, /988/);
  assert.match(payload.reply, /911/);
});

test('missing OpenAI key preserves the mock fallback contract', async () => {
  delete process.env.OPENAI_API_KEY;
  const request = new Request('https://example.test/api/chat', {
    method: 'POST',
    headers: {'content-type': 'application/json', 'x-forwarded-for': '198.51.100.45'},
    body: JSON.stringify({
      messages: [{role: 'user', content: 'Help me plan one small next step.'}],
      companion: {name: 'TestBuddy'},
    }),
  });
  const response = await action({request, params: {}, context: {}});
  assert.equal(response.status, 200);
  const payload = await response.json();
  assert.equal(payload.mock, true);
  assert.match(payload.reply, /TestBuddy/);
});
