require('dotenv').config();
const http = require('http');
const fs = require('fs/promises');
const path = require('path');

const PORT = process.env.PORT || 3000;

function send(res, status, body, type = 'text/plain') {
  res.writeHead(status, { 'Content-Type': `${type}; charset=utf-8` });
  res.end(body);
}

const server = http.createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');

  if (req.method !== 'GET') return send(res, 404, 'Not Found');
  if (pathname === '/') return send(res, 200, 'Welcome');
  if (pathname === '/time') {
    return send(res, 200, JSON.stringify({ time: new Date().toISOString() }), 'application/json');
  }
  if (pathname === '/data') {
    try {
      const data = await fs.readFile(path.join(__dirname, 'data.json'), 'utf8');
      return send(res, 200, data, 'application/json');
    } catch {
      return send(res, 500, 'Could not read data.json');
    }
  }
  return send(res, 404, 'Not Found');
});

server.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
