// Practice app for the course: sign in, then manage a task list.
// Everything is kept in memory and is lost when the server stops.
import { createServer } from 'node:http';
import { randomUUID } from 'node:crypto';
import { readFile } from 'node:fs/promises';

const PORT = Number(process.env.PORT ?? 4320);
// Any email address can sign in with this practice password.
const PASSWORD = 'Test@1234';
const tasksByUser = new Map(); // email -> task[]

const files = {
  '/': ['login.html', 'text/html'],
  '/tasks': ['tasks.html', 'text/html'],
  '/login.js': ['login.js', 'text/javascript'],
  '/tasks.js': ['tasks.js', 'text/javascript'],
  '/style.css': ['style.css', 'text/css'],
};

function send(res, status, body, type = 'application/json', headers = {}) {
  res.writeHead(status, {
    'Content-Type': `${type}; charset=utf-8`,
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Content-Security-Policy': "default-src 'self'",
    ...headers,
  });
  res.end(type === 'application/json' && body !== undefined ? JSON.stringify(body) : body);
}

async function readJson(req) {
  if (!req.headers['content-type']?.startsWith('application/json')) return null;
  let raw = '';
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 10_000) return null;
  }
  try {
    const value = JSON.parse(raw);
    return value && typeof value === 'object' ? value : null;
  } catch {
    return null;
  }
}

// The cookie holds the email, so a saved login still works after a restart.
// Never do this in a real app: anyone could write this cookie.
function signedInUser(req) {
  const sid = /(?:^|;\s*)sid=([\w-]+)/.exec(req.headers.cookie ?? '')?.[1];
  return sid && Buffer.from(sid, 'base64url').toString();
}

function cleanTitle(value) {
  const title = typeof value === 'string' ? value.trim() : '';
  return title.length >= 1 && title.length <= 100 ? title : null;
}

async function handle(req, res) {
  const { pathname } = new URL(req.url, 'http://localhost');
  const user = signedInUser(req);

  if (req.method === 'GET' && Object.hasOwn(files, pathname)) {
    if (pathname === '/tasks' && !user) return send(res, 302, '', 'text/plain', { Location: '/' });
    const [name, type] = files[pathname];
    return send(res, 200, await readFile(new URL(`./public/${name}`, import.meta.url)), type);
  }

  if (req.method === 'POST' && pathname === '/api/login') {
    const body = await readJson(req);
    const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || body.password !== PASSWORD) {
      return send(res, 401, { error: 'Wrong email or password' });
    }
    const sid = Buffer.from(email).toString('base64url');
    return send(res, 200, { email }, 'application/json', {
      'Set-Cookie': `sid=${sid}; HttpOnly; SameSite=Strict; Path=/`,
    });
  }

  const taskId = /^\/api\/tasks\/([\w-]+)$/.exec(pathname)?.[1];
  const known = ['/api/logout', '/api/me', '/api/tasks'].includes(pathname) || taskId;
  if (!known) return send(res, 404, { error: 'Not found' });
  if (!user) return send(res, 401, { error: 'Please sign in' });

  if (req.method === 'POST' && pathname === '/api/logout') {
    return send(res, 204, undefined, 'application/json', { 'Set-Cookie': 'sid=; Max-Age=0; Path=/' });
  }
  if (req.method === 'GET' && pathname === '/api/me') return send(res, 200, { email: user });

  const tasks = tasksByUser.get(user) ?? [];
  tasksByUser.set(user, tasks);

  if (pathname === '/api/tasks') {
    if (req.method === 'GET') return send(res, 200, tasks);
    if (req.method === 'POST') {
      const title = cleanTitle((await readJson(req))?.title);
      if (!title) return send(res, 400, { error: 'Title must be 1 to 100 characters' });
      const task = { id: randomUUID(), title, done: false };
      tasks.push(task);
      return send(res, 201, task);
    }
  }

  if (taskId) {
    const task = tasks.find((t) => t.id === taskId);
    if (!task) return send(res, 404, { error: 'Task not found' });
    if (req.method === 'PATCH') {
      const body = await readJson(req);
      const title = body?.title === undefined ? task.title : cleanTitle(body.title);
      const done = body?.done === undefined ? task.done : body.done;
      if (!body || !title || typeof done !== 'boolean') return send(res, 400, { error: 'Invalid update' });
      Object.assign(task, { title, done });
      return send(res, 200, task);
    }
    if (req.method === 'DELETE') {
      tasks.splice(tasks.indexOf(task), 1);
      return send(res, 204);
    }
  }

  return send(res, 405, { error: 'Method not allowed' });
}

createServer((req, res) => {
  handle(req, res).catch((error) => {
    console.error(error);
    if (!res.headersSent) send(res, 500, { error: 'Server error' });
  });
}).listen(PORT, '127.0.0.1', () => console.log(`Practice app: http://127.0.0.1:${PORT}`));
