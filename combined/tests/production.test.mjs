import {test, before, after} from 'node:test';
import assert from 'node:assert/strict';
import {createServer, request as httpRequest} from 'node:http';
import handler from '../api/handler.js';
import {readFile} from 'node:fs/promises';
let server, base;
before(async () => {
  server = createServer(handler);
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(async () => {server.closeAllConnections(); await new Promise(resolve => server.close(resolve));});
for (const [path, expected] of [
  ['/', 'Building Dreams'],
  ['/prezzure-ai', 'PREZZURE AI'],
]) test(`SSR ${path} through production Node adapter`, async () => {
  const res = await fetch(base + path);
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-type'), /text\/html/);
  assert.ok(res.headers.get('content-security-policy'));
  const html = await res.text();
  assert.ok(html.includes(expected));
  assert.match(html, /Call 911/);
  assert.match(html, /Call 988/);
  assert.match(html, /Text 988/);
  assert.match(html, /Buildingdreams@weriseabove.life/);
});
async function chat(body, method = 'POST') {
  return fetch(base + '/api/chat', {method, headers: {'content-type':'application/json', 'accept-language':'en-US,en;q=0.9'}, body: JSON.stringify(body)});
}
test('legacy companion path redirects to the canonical front door', async () => {
  const response = await fetch(base + '/prezzure', {redirect: 'manual'});
  assert.equal(response.status, 308);
  assert.equal(response.headers.get('location'), '/prezzure-ai');
});
test('immigration and documentation details are rejected before provider processing', async () => {
  const response = await chat({messages: [{role:'user',content:'I am undocumented and need help.'}]});
  assert.equal(response.status, 400);
  assert.equal(response.headers.get('x-prezzure-protected-data'), 'rejected');
  const result = await response.json();
  assert.doesNotMatch(JSON.stringify(result), /undocumented/);
  assert.match(result.error, /Buildingdreams@weriseabove.life/);
});
test('everyday ice and Visa-card wording is not rejected as protected data', async () => {
  const previousKey = process.env.OPENAI_API_KEY;
  delete process.env.OPENAI_API_KEY;
  try {
    for (const content of ['Where can I get ice cream nearby?', 'My Visa card was declined, what are my options?']) {
      const response = await chat({messages: [{role: 'user', content}]});
      // No provider key in test: 503 proves the message passed the
      // protected-data gate instead of being rejected with 400.
      assert.equal(response.status, 503);
      assert.notEqual(response.headers.get('x-prezzure-protected-data'), 'rejected');
    }
  } finally {
    if (previousKey !== undefined) process.env.OPENAI_API_KEY = previousKey;
  }
});
test('chat returns an honest unavailable state when the provider key is absent', async () => {
  const previousKey = process.env.OPENAI_API_KEY;
  delete process.env.OPENAI_API_KEY;
  const res = await chat({messages: [{role:'user',content:'Hello'}], companion:{name:'TestBuddy'}});
  if (previousKey !== undefined) process.env.OPENAI_API_KEY = previousKey;
  assert.equal(res.status, 503);
  assert.equal(res.headers.get('cache-control'), 'no-store');
  const result = await res.json();
  assert.match(result.error, /988/);
  assert.match(result.error, /Buildingdreams@weriseabove.life/);
});
test('crisis language short-circuits the provider and removes chat history', async () => {
  const res = await chat({messages: [{role:'user',content:'I want to kill myself.'}]});
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('x-prezzure-safety'), 'stop');
  const result = await res.json();
  assert.match(result.reply, /988/);
  assert.match(result.reply, /911/);
});
test('invalid messages and malformed JSON return 400, not crashes', async () => {
  for (const body of [null, {}, {messages:[null]}, {messages:[{role:'invalid',content:'hi'}]}]) {
    assert.equal((await chat(body)).status, 400);
  }
  const res = await fetch(base + '/api/chat', {method:'POST', body:'{'});
  assert.equal(res.status, 400);
});
test('unsupported methods return 405', async () => {
  assert.equal((await fetch(base + '/api/chat')).status, 405);
  assert.equal((await chat({}, 'PUT')).status, 405);
});

test('Golden City hero keeps its honest reserved frame without requesting missing WebP assets', async () => {
  const response = await fetch(base + '/');
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.ok(html.includes('class="bd-hero-media"'));
  assert.ok(html.includes('class="bd-hero"'));
  assert.ok(html.includes('REPROGRAMMING THE NEW WORLD'));
  assert.ok(!html.includes('building-dreams-golden-city-3.0.webp'));
  assert.ok(!html.includes('building-dreams-logo-hero.webp'));
});

test('robots.txt and sitemap.xml remain available through the production adapter', async () => {
  const robots = await fetch(base + '/robots.txt');
  assert.equal(robots.status, 200);
  assert.ok((robots.headers.get('content-type') || '').includes('text/plain'));
  assert.ok((await robots.text()).includes('Sitemap: https://www.buildingdreams.life/sitemap.xml'));

  const sitemap = await fetch(base + '/sitemap.xml');
  assert.equal(sitemap.status, 200);
  assert.ok((sitemap.headers.get('content-type') || '').includes('application/xml'));
  const xml = await sitemap.text();
  assert.ok(xml.includes('<urlset'));
  assert.ok(xml.includes('https://www.buildingdreams.life/prezzure-ai'));
});

test('unknown pages return 404 rather than commerce/provider errors', async () => {
  const res = await fetch(base + '/not-a-page');
  assert.equal(res.status, 404);
  assert.match(await res.text(), /988/);
});

test('Hebrew crisis disclosure stops before provider processing with an English browser locale', async () => {
  const previousKey = process.env.OPENAI_API_KEY;
  delete process.env.OPENAI_API_KEY;
  try {
    const response = await chat({messages: [{role: 'user', content: 'אני רוצה למות'}]});
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('x-prezzure-safety'), 'stop');
    const result = await response.json();
    assert.match(result.reply, /988/);
  } finally {
    if (previousKey !== undefined) process.env.OPENAI_API_KEY = previousKey;
  }
});

test('Thai crisis disclosure stops before provider processing without a browser locale', async () => {
  const previousKey = process.env.OPENAI_API_KEY;
  delete process.env.OPENAI_API_KEY;
  try {
    const response = await fetch(base + '/api/chat', {
      method: 'POST',
      headers: {'content-type': 'application/json'},
      body: JSON.stringify({messages: [{role: 'user', content: 'ฉันอยากตาย'}]}),
    });
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('x-prezzure-safety'), 'stop');
    const result = await response.json();
    assert.match(result.reply, /988/);
  } finally {
    if (previousKey !== undefined) process.env.OPENAI_API_KEY = previousKey;
  }
});

test('oversized request bodies return 413 before route processing', async () => {
  const response = await fetch(base + '/api/chat', {
    method: 'POST',
    headers: {'content-type': 'application/json'},
    body: 'x'.repeat(256 * 1024 + 1),
  });
  assert.equal(response.status, 413);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  const result = await response.json();
  assert.match(result.error, /too large/i);
});

test('chunked oversized request bodies return 413 without buffering past the limit', async () => {
  const target = new URL(base + '/api/chat');
  const result = await new Promise((resolve, reject) => {
    const request = httpRequest({
      hostname: target.hostname,
      port: Number(target.port),
      path: target.pathname,
      method: 'POST',
      headers: {'content-type': 'application/json', 'transfer-encoding': 'chunked'},
    }, response => {
      const chunks = [];
      response.on('data', chunk => chunks.push(Buffer.from(chunk)));
      response.on('end', () => resolve({
        status: response.statusCode,
        body: Buffer.concat(chunks).toString('utf8'),
      }));
    });
    request.on('error', reject);
    request.write(Buffer.alloc(256 * 1024, 0x61));
    request.write(Buffer.from('x'));
    request.end();
  });
  assert.equal(result.status, 413);
  assert.match(result.body, /Request body too large/);
});

test('homepage canonical and icon point at the www primary host and existing svg', async () => {
  const response = await fetch(base + '/');
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.ok(html.includes('rel="canonical" href="https://www.buildingdreams.life/"'));
  assert.ok(html.includes('property="og:url" content="https://www.buildingdreams.life/"'));
  assert.ok(!html.includes('https://buildingdreams.life/'));
  assert.ok(html.includes('rel="icon" type="image/svg+xml" href="/favicon.svg"'));
  assert.ok(!html.includes('building-dreams-favicon-512.png'));
});

test('vercel rewrites the legacy favicon png path to the existing svg before the catch-all', async () => {
  const config = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'));
  assert.deepEqual(config.rewrites[0], {
    source: '/building-dreams-favicon-512.png',
    destination: '/favicon.svg',
  });
  assert.equal(config.rewrites.at(-1).destination, '/api/handler');
});
