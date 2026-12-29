import http from 'node:http';
import { handleContactRequest, loadLocalEnv } from './contactHandler.mjs';

await loadLocalEnv();

const PORT = Number(process.env.PORT || 3001);

const server = http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-admin-key');

  if ((req.url || '').startsWith('/api/contact')) {
    await handleContactRequest(req, res);
    return;
  }

  res.statusCode = 404;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify({ ok: false, error: 'Not found' }));
});

server.listen(PORT, () => {
  console.log(`Contact API listening at http://localhost:${PORT}/api/contact`);
});
