import {createServer} from 'node:http';
import handler from './api/handler.js';

const port = Number(process.env.PORT || 3000);

const server = createServer((request, response) => {
  Promise.resolve(handler(request, response)).catch((error) => {
    console.error('Building Dreams request failed:', error);
    if (!response.headersSent) response.statusCode = 500;
    response.end('Internal Server Error');
  });
});

server.listen(port, '0.0.0.0', () => {
  console.log(`Building Dreams listening on 0.0.0.0:${port}`);
});