import {readFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const CLIENT_DIRECTORY = fileURLToPath(new URL('./dist/client/', import.meta.url));

const CONTENT_TYPES = {
  '.css': 'text/css; charset=utf-8',
  '.gif': 'image/gif',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
};


// Referenced brand assets whose binaries were never committed (live 404s
// in Render logs, 2026-12-19). Alias to the existing Building Dreams mark
// (public/favicon.svg) byte-for-byte until ALLWAYZ supplies the real
// logo/favicon binaries; no new visual is invented here.
const ASSET_ALIASES = {
  '/building-dreams-favicon-512.png': '/favicon.svg',
  '/building-dreams-logo-header.webp': '/favicon.svg',
};

export async function serveStaticAsset(request, response, {clientDir = CLIENT_DIRECTORY} = {}) {
  const method = request.method || 'GET';
  if (method !== 'GET' && method !== 'HEAD') return false;

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url || '/', 'http://localhost').pathname);
  } catch {
    response.statusCode = 400;
    response.end('Bad Request');
    return true;
  }

  if (pathname === '/' || (!pathname.startsWith('/assets/') && !path.posix.extname(pathname))) {
    return false;
  }

  const root = path.resolve(clientDir);
  const servedPath = ASSET_ALIASES[pathname] || pathname;
  const filePath = path.resolve(root, `.${servedPath}`);
  if (filePath !== root && !filePath.startsWith(`${root}${path.sep}`)) {
    response.statusCode = 400;
    response.end('Bad Request');
    return true;
  }

  let body;
  try {
    body = await readFile(filePath);
  } catch (error) {
    if (error?.code === 'ENOENT' || error?.code === 'EISDIR' || error?.code === 'ENOTDIR') {
      // No file by that name in the client build — fall through to the app
      // handler instead of answering 404 here. React Router serves
      // extensioned resource routes (e.g. /robots.txt, /sitemap.xml) from
      // the server build, so a missing file on disk is not a 404 by itself.
      return false;
    }
    throw error;
  }

  const extension = path.extname(filePath).toLowerCase();
  response.statusCode = 200;
  response.setHeader('Content-Type', CONTENT_TYPES[extension] || 'application/octet-stream');
  response.setHeader('Content-Length', body.length);
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader(
    'Cache-Control',
    pathname.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'public, max-age=0, must-revalidate',
  );
  response.end(method === 'HEAD' ? undefined : body);
  return true;
}
