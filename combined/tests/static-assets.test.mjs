import {test, before, after} from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {mkdtemp, mkdir, rm, writeFile} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {serveStaticAsset} from '../static-assets.mjs';

let server;
let base;
let clientDir;
let outsideFile;

before(async () => {
  clientDir = await mkdtemp(path.join(os.tmpdir(), 'building-dreams-client-'));
  await mkdir(path.join(clientDir, 'assets'));
  await writeFile(path.join(clientDir, 'assets', 'app.js'), 'window.buildingDreams = true;');
  await writeFile(path.join(clientDir, 'assets', 'app.css'), 'body { color: #222; }');
  await writeFile(path.join(clientDir, 'favicon.svg'), '<svg xmlns="http://www.w3.org/2000/svg"></svg>');
  outsideFile = path.join(path.dirname(clientDir), 'building-dreams-outside-secret.txt');
  await writeFile(outsideFile, 'must never be served');

  server = createServer(async (request, response) => {
    try {
      const handled = await serveStaticAsset(request, response, {clientDir});
      if (!handled) {
        response.statusCode = 418;
        response.end('Not a static asset');
      }
    } catch {
      response.statusCode = 500;
      response.end('Static asset error');
    }
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  server.closeAllConnections();
  await new Promise((resolve) => server.close(resolve));
  await rm(clientDir, {recursive: true, force: true});
  await rm(outsideFile, {force: true});
});

test('serves built JavaScript assets with a JavaScript content type', async () => {
  const response = await fetch(`${base}/assets/app.js?v=1`);
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /javascript/);
  assert.match(response.headers.get('cache-control'), /immutable/);
  assert.match(await response.text(), /buildingDreams/);
});

test('serves built CSS assets with a CSS content type', async () => {
  const response = await fetch(`${base}/assets/app.css`);
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /text\/css/);
  assert.match(await response.text(), /color: #222/);
});

test('serves root public files such as the favicon', async () => {
  const response = await fetch(`${base}/favicon.svg`);
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /image\/svg\+xml/);
  assert.match(await response.text(), /<svg/);
});

test('supports HEAD requests without returning an asset body', async () => {
  const response = await fetch(`${base}/assets/app.js`, {method: 'HEAD'});
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /javascript/);
  assert.equal(await response.text(), '');
});

test('falls through for missing static assets', async () => {
  // Since the /robots.txt + /sitemap.xml fix (PR #36), a file missing from
  // the client build is not a 404 at this layer: the request falls through
  // to the app handler (the 418 marker in this harness), which owns the
  // final answer for extensioned paths.
  const response = await fetch(`${base}/assets/missing.js`);
  assert.equal(response.status, 418);
  assert.equal(await response.text(), 'Not a static asset');
});

test('rejects decoded path traversal outside the client build directory', async () => {
  const response = await fetch(`${base}/..%2fbuilding-dreams-outside-secret.txt`);
  assert.equal(response.status, 400);
  assert.notEqual(await response.text(), 'must never be served');
});

test('leaves application routes for the React Router handler', async () => {
  const response = await fetch(`${base}/prezzure`);
  assert.equal(response.status, 418);
  assert.equal(await response.text(), 'Not a static asset');
});
