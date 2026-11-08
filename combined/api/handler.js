import {createRequestHandler} from 'react-router';
import * as build from '../dist/server/index.js';
const handle = createRequestHandler(build, 'production');
export const config = {api: {bodyParser: false}};
export default async function handler(req, res) {
  try {
    const headers = new Headers();
    for (const [key, value] of Object.entries(req.headers)) {
      if (Array.isArray(value)) value.forEach(item => headers.append(key, item));
      else if (value !== undefined) headers.set(key, value);
    }
    const method = req.method || 'GET';
    const hasBody = method !== 'GET' && method !== 'HEAD';
    const chunks = [];
    if (hasBody) for await (const chunk of req) chunks.push(Buffer.from(chunk));
    const host = headers.get('x-forwarded-host') || headers.get('host') || 'localhost';
    const protocol = headers.get('x-forwarded-proto') || 'http';
    const request = new Request(new URL(req.url || '/', `${protocol}://${host}`), {
      method, headers, ...(hasBody ? {body: Buffer.concat(chunks)} : {}),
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
