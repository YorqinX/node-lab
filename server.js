require('dotenv').config();
const http = require('http');
const fs = require('fs/promises');
const path = require('path');

const PORT = process.env.PORT || 3000;
const STUDENTS_FILE = path.join(__dirname, 'students.json');

const TYPES = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
};

const gradeFor = (avg) => (avg >= 90 ? 'A' : avg >= 80 ? 'B' : avg >= 70 ? 'C' : avg >= 60 ? 'D' : 'F');

function send(res, status, body, type = 'text/plain') {
  res.writeHead(status, {
    'Content-Type': `${type}; charset=utf-8`,
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(body);
}
const json = (res, status, data) => send(res, status, JSON.stringify(data), 'application/json');

async function readBody(req) {
  let raw = '';
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 1e5) throw new Error('Body too large');
  }
  return raw ? JSON.parse(raw) : {};
}

const loadStudents = async () => JSON.parse(await fs.readFile(STUDENTS_FILE, 'utf8'));
const saveStudents = (list) => fs.writeFile(STUDENTS_FILE, JSON.stringify(list, null, 2));

function withGrade(s) {
  const average = s.scores.length ? s.scores.reduce((a, b) => a + b, 0) / s.scores.length : 0;
  return { ...s, average: Number(average.toFixed(2)), grade: gradeFor(average) };
}

function validate(body) {
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  if (!name) return { error: 'name is required' };
  const scores = body.scores;
  if (!Array.isArray(scores) || scores.length === 0 || scores.some((n) => typeof n !== 'number' || n < 0 || n > 100)) {
    return { error: 'scores must be a non-empty array of numbers from 0 to 100' };
  }
  return { name, scores };
}

async function students(req, res, id) {
  const list = await loadStudents();
  // Give old records without ids a stable id (index based) the first time.
  list.forEach((s, i) => { if (!s.id) s.id = i + 1; });

  if (req.method === 'GET' && id === null) return json(res, 200, list.map(withGrade));

  if (req.method === 'POST' && id === null) {
    const v = validate(await readBody(req));
    if (v.error) return json(res, 400, { error: v.error });
    const student = { id: Math.max(0, ...list.map((s) => s.id)) + 1, ...v };
    list.push(student);
    await saveStudents(list);
    return json(res, 201, withGrade(student));
  }

  const index = list.findIndex((s) => s.id === id);
  if (index === -1) return json(res, 404, { error: 'Student not found' });

  if (req.method === 'GET') return json(res, 200, withGrade(list[index]));
  if (req.method === 'PUT') {
    const v = validate({ ...list[index], ...(await readBody(req)) });
    if (v.error) return json(res, 400, { error: v.error });
    list[index] = { id, ...v };
    await saveStudents(list);
    return json(res, 200, withGrade(list[index]));
  }
  if (req.method === 'DELETE') {
    const [removed] = list.splice(index, 1);
    await saveStudents(list);
    return json(res, 200, withGrade(removed));
  }
  return json(res, 405, { error: 'Method not allowed' });
}

async function serveStatic(res, pathname) {
  const file = pathname === '/grades' ? 'index.html' : pathname.slice(1);
  const full = path.join(__dirname, 'public', file);
  if (!full.startsWith(path.join(__dirname, 'public'))) return send(res, 404, 'Not Found');
  try {
    const data = await fs.readFile(full);
    return send(res, 200, data, TYPES[path.extname(full)] || 'text/plain');
  } catch {
    return send(res, 404, 'Not Found');
  }
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const { pathname } = url;
  try {
    if (req.method === 'OPTIONS') return send(res, 204, '');

    // Original Week 14 routes: / says Welcome, /time returns JSON, /data reads a file
    if (req.method === 'GET' && pathname === '/') return send(res, 200, 'Welcome');
    if (req.method === 'GET' && pathname === '/time') return json(res, 200, { time: new Date().toISOString() });
    if (req.method === 'GET' && pathname === '/data') {
      return send(res, 200, await fs.readFile(path.join(__dirname, 'data.json'), 'utf8'), 'application/json');
    }
    // Reads query strings and replies based on them
    if (req.method === 'GET' && pathname === '/greet') {
      const name = url.searchParams.get('name') || 'stranger';
      return json(res, 200, { message: `Hello, ${name}!` });
    }
    // Reads a JSON body and replies based on it
    if (req.method === 'POST' && pathname === '/echo') {
      const body = await readBody(req);
      return json(res, 200, { youSent: body, receivedAt: new Date().toISOString() });
    }

    // Student grade app API
    const match = pathname.match(/^\/api\/students(?:\/(\d+))?$/);
    if (match) return await students(req, res, match[1] ? Number(match[1]) : null);

    if (req.method === 'GET') return await serveStatic(res, pathname);
    return send(res, 404, 'Not Found');
  } catch (error) {
    if (error instanceof SyntaxError) return json(res, 400, { error: 'Invalid JSON' });
    console.error(error);
    return json(res, 500, { error: 'Server error' });
  }
});

server.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
