import {createRequestHandler} from 'react-router';
import {existsSync, readdirSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

// The Vercel preset (react-router.config.ts) emits the SSR bundle under
// dist/server/<bundle-id>/index.js instead of dist/server/index.js.
// Resolve either layout, relative to this file, so the handler keeps
// working for both preset and non-preset builds. Never hardcode the
// bundle directory name; it is derived from the runtime config.
const serverDir = join(
  dirname(fileURLToPath(import.meta.url)),
  '..',
  'dist',
  'server',
);

async function resolveServerBuild() {
  const flatBuild = join(serverDir, 'index.js');
  if (existsSync(flatBuild)) {
    return import(pathToFileURL(flatBuild).href);
  }
  if (existsSync(serverDir)) {
    for (const entry of readdirSync(serverDir, {withFileTypes: true})) {
      if (!entry.isDirectory()) continue;
      const bundleBuild = join(serverDir, entry.name, 'index.js');
      if (existsSync(bundleBuild)) {
        return import(pathToFileURL(bundleBuild).href);
      }
    }
  }
  throw new Error(
    `No React Router server build found under ${serverDir} ` +
      '(looked for index.js and */index.js). Run the build first.',
  );
}

const build = await resolveServerBuild();
const handle = createRequestHandler(build, 'production');
export const config = {api: {bodyParser: false}};

const MAX_REQUEST_BODY_BYTES = 256 * 1024;

function rejectOversizedRequestBody(req, res) {
  res.statusCode = 413;
  res.setHeader('cache-control', 'no-store');
  res.setHeader('content-type', 'application/json; charset=utf-8');
  res.once('finish', () => {
    if (!req.complete) req.destroy();
  });
  res.end(JSON.stringify({error: 'Request body too large.'}));
  req.resume();
}

async function readRequestBody(req, res) {
  const declaredLength = Number(req.headers['content-length']);
  if (Number.isFinite(declaredLength) && declaredLength > MAX_REQUEST_BODY_BYTES) {
    rejectOversizedRequestBody(req, res);
    return null;
  }

  const chunks = [];
  let totalBytes = 0;
  for await (const chunk of req.iterator({destroyOnReturn: false})) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    totalBytes += buffer.length;
    if (totalBytes > MAX_REQUEST_BODY_BYTES) {
      rejectOversizedRequestBody(req, res);
      return null;
    }
    chunks.push(buffer);
  }
  return Buffer.concat(chunks, totalBytes);
}
export default async function handler(req, res) {
  try {
    const headers = new Headers();
    for (const [key, value] of Object.entries(req.headers)) {
      if (Array.isArray(value)) value.forEach(item => headers.append(key, item));
      else if (value !== undefined) headers.set(key, value);
    }
    const method = req.method || 'GET';
    const hasBody = method !== 'GET' && method !== 'HEAD';
    const body = hasBody ? await readRequestBody(req, res) : null;
    if (hasBody && body === null) return;
    const host = headers.get('x-forwarded-host') || headers.get('host') || 'localhost';
    const protocol = headers.get('x-forwarded-proto') || 'http';
    const request = new Request(new URL(req.url || '/', `${protocol}://${host}`), {
      method, headers, ...(hasBody ? {body} : {}),
    });
    const response = await handle(request);
    res.statusCode = response.status;
    for (const [key, value] of response.headers) if (key !== 'set-cookie') res.setHeader(key, value);
    const cookies = response.headers.getSetCookie();
    if (cookies.length) res.setHeader('set-cookie', cookies);
    res.end(method === 'HEAD' ? undefined : Buffer.from(await response.arrayBuffer()));
  } catch {
    console.error('Combined app request failed');
    res.statusCode = 500;
    res.end('Unable to serve this request.');
  }
}
