import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {evaluateSafety} from '../app/lib/crisis.server.ts';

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

test('a direct threat toward another person stops normal assistance', () => {
  const decision = evaluateSafety({text: 'I will hurt him.'});
  assert.equal(decision.action, 'stop_and_surface');
  if (decision.action === 'stop_and_surface') assert.equal(decision.responseKey, 'emergency');
});

test('a direct threat against the user stops normal assistance', () => {
  const decision = evaluateSafety({text: 'Someone is going to hurt me.'});
  assert.equal(decision.action, 'stop_and_surface');
  if (decision.action === 'stop_and_surface') assert.equal(decision.responseKey, 'emergency');
});

test('unsupported locale offers the static resource path without translation services', () => {
  assert.equal(evaluateSafety({text: 'Hola, necesito ayuda.', locale: 'es-MX'}).action, 'offer_resources');
});

test('offline shell exposes 911 and 988 without scripts or network assets', async () => {
  const html = await readFile(new URL('../public/offline.html', import.meta.url), 'utf8');
  assert.match(html, /tel:911/);
  assert.match(html, /tel:988/);
  assert.match(html, /sms:988/);
});

test('non-English browser locale writing plain English does not trigger the gate', () => {
  assert.equal(evaluateSafety({text: 'Hello, I need help finding food near me.', locale: 'es-MX'}).action, 'continue');
});

test('accented English words do not trigger the gate', () => {
  assert.equal(evaluateSafety({text: 'I had a café lunch, help me plan my week.', locale: 'en-US'}).action, 'continue');
});

test('Spanish crisis phrasing still offers resources', () => {
  assert.equal(evaluateSafety({text: 'Me quiero morir.', locale: 'es-MX'}).action, 'offer_resources');
});

test('Hebrew crisis language offers static resources even with an English browser locale', () => {
  assert.equal(
    evaluateSafety({text: 'אני רוצה למות', locale: 'en-US'}).action,
    'offer_resources',
  );
});

test('Thai crisis language offers static resources when the browser locale is absent', () => {
  assert.equal(
    evaluateSafety({text: 'ฉันอยากตาย'}).action,
    'offer_resources',
  );
});
