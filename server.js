'use strict';
/* Organiza · Teresina — servidor
   Node.js puro (sem dependências) + SQLite embutido (node:sqlite).
   Uso: node server.js   (variáveis: PORT, DATA_DIR, COOKIE_SECURE) */
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { DatabaseSync } = require('node:sqlite');

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.resolve(process.env.DATA_DIR || path.join(__dirname, 'data'));
const COOKIE_SECURE = process.env.COOKIE_SECURE === '1';
const PUBLIC_DIR = path.join(__dirname, 'public');
const SESSION_DAYS = 30;
const MAX_BODY = 8 * 1024 * 1024; // 8 MB (backup com fotos de documentos)

fs.mkdirSync(DATA_DIR, { recursive: true });
const db = new DatabaseSync(path.join(DATA_DIR, 'organiza.db'));
db.exec(`
PRAGMA journal_mode=WAL;
PRAGMA foreign_keys=ON;
CREATE TABLE IF NOT EXISTS usuarios(
  id TEXT PRIMARY KEY, nome TEXT NOT NULL, nome_key TEXT NOT NULL UNIQUE,
  pin TEXT NOT NULL, admin INTEGER NOT NULL DEFAULT 0, ativo INTEGER NOT NULL DEFAULT 1,
  lang TEXT NOT NULL DEFAULT 'pt-BR', criado INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS sessoes(
  token TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE, exp INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS docs(
  path TEXT PRIMARY KEY, col TEXT NOT NULL, data TEXT NOT NULL, upd INTEGER NOT NULL, por TEXT);
CREATE INDEX IF NOT EXISTS docs_col ON docs(col);
`);

/* ---------- utilitários ---------- */
const now = () => Date.now();
const nid = () => crypto.randomBytes(9).toString('base64url');
const sha = s => crypto.createHash('sha256').update(s).digest('hex');
const nomeKey = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').trim().toLowerCase().replace(/\s+/g, ' ');
function hashPin(pin) {
  const salt = crypto.randomBytes(16);
  const h = crypto.scryptSync(String(pin), salt, 32, { N: 16384, r: 8, p: 1 });
  return 's1$' + salt.toString('hex') + '$' + h.toString('hex');
}
function checkPin(pin, stored) {
  const [v, salt, h] = String(stored).split('$');
  if (v !== 's1' || !salt || !h) return false;
  const x = crypto.scryptSync(String(pin), Buffer.from(salt, 'hex'), 32, { N: 16384, r: 8, p: 1 });
  return crypto.timingSafeEqual(x, Buffer.from(h, 'hex'));
}
const validPin = p => /^\d{4,6}$/.test(String(p || ''));
const validNome = n => typeof n === 'string' && n.trim().length >= 2 && n.trim().length <= 40;
const LANGS = ['pt-BR', 'pt-PT', 'en-GB', 'es-ES'];

/* Caminhos de dados permitidos (o resto é recusado) */
const PATH_RE = /^(mov|tasks|arquivos)\/[A-Za-z0-9_.\-]{1,80}$|^config\/(espaco|contas|categorias|regras)$/;
const COLS = ['mov', 'tasks', 'arquivos', 'config'];
const colOf = p => p.split('/')[0];

/* ---------- proteção contra tentativa de PIN ---------- */
const fails = new Map(); // chave -> {n, ate}
const LOCK_MS = 15 * 60e3;
function blocked(k) { const f = fails.get(k); return f && f.ate > now() ? f.ate : 0; }
function fail(k, max) {
  const f = fails.get(k) || { n: 0, ate: 0 };
  if (f.ate && f.ate <= now()) { f.n = 0; f.ate = 0; }
  f.n++; if (f.n >= max) f.ate = now() + LOCK_MS;
  fails.set(k, f);
}
setInterval(() => { const t = now(); for (const [k, f] of fails) if (f.ate && f.ate < t) fails.delete(k); }, 60e3).unref();
setInterval(() => db.prepare('DELETE FROM sessoes WHERE exp < ?').run(now()), 3600e3).unref();

/* ---------- eventos em tempo real (SSE) ---------- */
const clients = new Set();
function broadcast(p) { const msg = `data: ${JSON.stringify({ path: p })}\n\n`; for (const c of clients) c.write(msg); }
setInterval(() => { for (const c of clients) c.write(': ping\n\n'); }, 25e3).unref();

/* ---------- http helpers ---------- */
function send(res, code, obj, headers = {}) {
  const body = obj === undefined ? '' : JSON.stringify(obj);
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers });
  res.end(body);
}
function readBody(req) {
  return new Promise((ok, no) => {
    let n = 0; const chunks = [];
    req.on('data', c => { n += c.length; if (n > MAX_BODY) { no(Object.assign(new Error('grande'), { code: 413 })); req.destroy(); } else chunks.push(c); });
    req.on('end', () => { try { ok(chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {}); } catch (e) { no(Object.assign(new Error('json'), { code: 400 })); } });
    req.on('error', no);
  });
}
function cookies(req) {
  const o = {}; (req.headers.cookie || '').split(';').forEach(c => { const i = c.indexOf('='); if (i > 0) o[c.slice(0, i).trim()] = decodeURIComponent(c.slice(i + 1).trim()); });
  return o;
}
function sessionCookie(token, maxAge) {
  return `org_s=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}` + (COOKIE_SECURE ? '; Secure' : '');
}
function ipOf(req) { return (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket.remoteAddress || '?'; }
function currentUser(req) {
  const tk = cookies(req).org_s; if (!tk) return null;
  const r = db.prepare(`SELECT u.id,u.nome,u.admin,u.ativo,u.lang,s.exp FROM sessoes s JOIN usuarios u ON u.id=s.user_id WHERE s.token=?`).get(sha(tk));
  if (!r || r.exp < now() || !r.ativo) return null;
  return { id: r.id, nome: r.nome, admin: !!r.admin, lang: r.lang };
}
function startSession(res, userId) {
  const tk = crypto.randomBytes(32).toString('base64url');
  db.prepare('INSERT INTO sessoes(token,user_id,exp) VALUES(?,?,?)').run(sha(tk), userId, now() + SESSION_DAYS * 864e5);
  return sessionCookie(tk, SESSION_DAYS * 86400);
}
const userCount = () => db.prepare('SELECT COUNT(*) n FROM usuarios').get().n;
const pubUser = u => ({ id: u.id, nome: u.nome, admin: !!u.admin, ativo: !!u.ativo });

/* ---------- dados ---------- */
function getDoc(p) { const r = db.prepare('SELECT data FROM docs WHERE path=?').get(p); return r ? JSON.parse(r.data) : null; }
function putDoc(p, data, by) {
  const v = { ...data, upd: now(), by };
  db.prepare('INSERT INTO docs(path,col,data,upd,por) VALUES(?,?,?,?,?) ON CONFLICT(path) DO UPDATE SET data=excluded.data,upd=excluded.upd,por=excluded.por')
    .run(p, colOf(p), JSON.stringify(v), v.upd, by);
  broadcast(p);
}
function delDocP(p) { db.prepare('DELETE FROM docs WHERE path=?').run(p); broadcast(p); }
function listCol(col) { return db.prepare('SELECT path,data FROM docs WHERE col=?').all(col).map(r => ({ ...JSON.parse(r.data), id: r.path.slice(col.length + 1) })); }

/* Importa o backup do Organiza antigo (localStorage "organiza-tec" ou backup deste sistema) */
function importBackup(obj, by) {
  const src = obj && typeof obj === 'object' ? (obj.docs && typeof obj.docs === 'object' ? obj.docs : obj) : {};
  const st = { mov: 0, itens: 0, tasks: 0, arquivos: 0, config: 0, ignorados: 0 };
  db.exec('BEGIN');
  try {
    for (const [p, v] of Object.entries(src)) {
      if (!PATH_RE.test(p) || !v || typeof v !== 'object') { st.ignorados++; continue; }
      const { upd, by: _b, id: _i, ...data } = v;
      const col = colOf(p);
      if (col === 'mov') {
        const cur = getDoc(p);
        const itens = Array.isArray(data.itens) ? data.itens.filter(x => x && x.id && x.d && typeof x.v === 'number') : [];
        if (cur && Array.isArray(cur.itens)) {
          const ids = new Set(cur.itens.map(x => x.id)); const add = itens.filter(x => !ids.has(x.id));
          st.itens += add.length; putDoc(p, { ...cur, itens: [...cur.itens, ...add] }, by);
        } else { st.itens += itens.length; putDoc(p, { conta: data.conta, mes: data.mes, itens }, by); }
        st.mov++;
      } else if (col === 'config' && p === 'config/contas') {
        const cur = getDoc(p); const lista = [...((cur && cur.lista) || [])];
        for (const c of (data.lista || [])) if (c && c.id && !lista.find(x => x.id === c.id)) lista.push(c);
        putDoc(p, { lista }, by); st.config++;
      } else if (col === 'config' && p === 'config/regras') {
        const cur = getDoc(p); const lista = [...((cur && cur.lista) || [])];
        for (const r of (data.lista || [])) if (r && r.k && !lista.find(x => x.k.toLowerCase() === String(r.k).toLowerCase())) lista.push(r);
        putDoc(p, { lista }, by); st.config++;
      } else if (col === 'config' && p === 'config/categorias') {
        const cur = getDoc(p) || { ent: [], sai: [] };
        const merge = (a, b) => [...new Set([...(a || []), ...(b || [])])];
        putDoc(p, { ent: merge(cur.ent, data.ent), sai: merge(cur.sai, data.sai) }, by); st.config++;
      } else {
        putDoc(p, data, by); st[col] = (st[col] || 0) + 1;
      }
    }
    db.exec('COMMIT');
  } catch (e) { db.exec('ROLLBACK'); throw e; }
  return st;
}

/* ---------- API ---------- */
async function api(req, res, url) {
  const m = req.method, p = url.pathname;
  // Toda escrita exige JSON (barreira simples contra CSRF, junto com SameSite=Strict)
  if (m !== 'GET' && !(req.headers['content-type'] || '').includes('application/json')) return send(res, 415, { erro: 'json' });

  if (p === '/api/state' && m === 'GET') {
    const u = currentUser(req);
    return send(res, 200, { setup: userCount() === 0, me: u, esp: getDoc('config/espaco') });
  }
  if (p === '/api/setup' && m === 'POST') {
    if (userCount() > 0) return send(res, 409, { erro: 'ja_configurado' });
    const b = await readBody(req);
    if (!validNome(b.nome) || !validPin(b.pin)) return send(res, 400, { erro: 'dados' });
    const id = nid();
    db.prepare('INSERT INTO usuarios(id,nome,nome_key,pin,admin,lang,criado) VALUES(?,?,?,?,1,?,?)')
      .run(id, b.nome.trim(), nomeKey(b.nome), hashPin(b.pin), LANGS.includes(b.lang) ? b.lang : 'pt-BR', now());
    return send(res, 200, { ok: true }, { 'Set-Cookie': startSession(res, id) });
  }
  if (p === '/api/login' && m === 'POST') {
    const b = await readBody(req); const ip = ipOf(req), k = nomeKey(b.nome);
    const lk = blocked('u:' + k) || blocked('ip:' + ip);
    if (lk) return send(res, 429, { erro: 'bloqueado', ate: lk });
    const u = db.prepare('SELECT * FROM usuarios WHERE nome_key=?').get(k);
    const ok = u && u.ativo && validPin(b.pin) && checkPin(b.pin, u.pin);
    if (!ok) { fail('u:' + k, 5); fail('ip:' + ip, 20); return send(res, 401, { erro: 'pin' }); }
    fails.delete('u:' + k);
    return send(res, 200, { ok: true }, { 'Set-Cookie': startSession(res, u.id) });
  }
  if (p === '/api/logout' && m === 'POST') {
    const tk = cookies(req).org_s; if (tk) db.prepare('DELETE FROM sessoes WHERE token=?').run(sha(tk));
    return send(res, 200, { ok: true }, { 'Set-Cookie': sessionCookie('', 0) });
  }

  const me = currentUser(req);
  if (!me) return send(res, 401, { erro: 'sessao' });

  if (p === '/api/me' && m === 'POST') {
    const b = await readBody(req);
    if (b.lang && LANGS.includes(b.lang)) db.prepare('UPDATE usuarios SET lang=? WHERE id=?').run(b.lang, me.id);
    return send(res, 200, { ok: true });
  }
  if (p === '/api/me/pin' && m === 'POST') {
    const b = await readBody(req); const u = db.prepare('SELECT pin FROM usuarios WHERE id=?').get(me.id);
    if (blocked('pin:' + me.id)) return send(res, 429, { erro: 'bloqueado' });
    if (!validPin(b.atual) || !checkPin(b.atual, u.pin)) { fail('pin:' + me.id, 5); return send(res, 401, { erro: 'pin' }); }
    if (!validPin(b.novo)) return send(res, 400, { erro: 'dados' });
    db.prepare('UPDATE usuarios SET pin=? WHERE id=?').run(hashPin(b.novo), me.id);
    return send(res, 200, { ok: true });
  }
  if (p === '/api/events' && m === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store', Connection: 'keep-alive', 'X-Accel-Buffering': 'no' });
    res.write(': ok\n\n'); clients.add(res); req.on('close', () => clients.delete(res)); return;
  }
  if (p === '/api/docs' && m === 'GET') {
    const col = url.searchParams.get('col');
    if (!COLS.includes(col)) return send(res, 400, { erro: 'col' });
    return send(res, 200, listCol(col));
  }
  if (p === '/api/doc') {
    const dp = url.searchParams.get('path') || '';
    if (!PATH_RE.test(dp)) return send(res, 400, { erro: 'path' });
    if (m === 'GET') return send(res, 200, getDoc(dp));
    if (m === 'PUT') { const b = await readBody(req); if (!b || typeof b !== 'object' || Array.isArray(b)) return send(res, 400, { erro: 'dados' }); putDoc(dp, b, me.id); return send(res, 200, { ok: true }); }
    if (m === 'DELETE') { delDocP(dp); return send(res, 200, { ok: true }); }
  }
  if (p === '/api/users' && m === 'GET') {
    return send(res, 200, db.prepare('SELECT * FROM usuarios ORDER BY nome').all().map(pubUser));
  }

  /* ---- só administradores ---- */
  if (!me.admin) return send(res, 403, { erro: 'admin' });
  if (p === '/api/users' && m === 'POST') {
    const b = await readBody(req);
    if (!validNome(b.nome) || !validPin(b.pin)) return send(res, 400, { erro: 'dados' });
    if (db.prepare('SELECT 1 FROM usuarios WHERE nome_key=?').get(nomeKey(b.nome))) return send(res, 409, { erro: 'nome' });
    db.prepare('INSERT INTO usuarios(id,nome,nome_key,pin,admin,lang,criado) VALUES(?,?,?,?,?,?,?)')
      .run(nid(), b.nome.trim(), nomeKey(b.nome), hashPin(b.pin), b.admin ? 1 : 0, 'pt-BR', now());
    return send(res, 200, { ok: true });
  }
  const um = p.match(/^\/api\/users\/([A-Za-z0-9_-]+)$/);
  if (um && m === 'POST') {
    const id = um[1], b = await readBody(req), u = db.prepare('SELECT * FROM usuarios WHERE id=?').get(id);
    if (!u) return send(res, 404, { erro: 'usuario' });
    if (id === me.id && (b.ativo === false || b.admin === false)) return send(res, 400, { erro: 'proprio' });
    if (b.pin !== undefined) { if (!validPin(b.pin)) return send(res, 400, { erro: 'dados' }); db.prepare('UPDATE usuarios SET pin=? WHERE id=?').run(hashPin(b.pin), id); fails.delete('u:' + u.nome_key); }
    if (typeof b.ativo === 'boolean') { db.prepare('UPDATE usuarios SET ativo=? WHERE id=?').run(b.ativo ? 1 : 0, id); if (!b.ativo) db.prepare('DELETE FROM sessoes WHERE user_id=?').run(id); }
    if (typeof b.admin === 'boolean') db.prepare('UPDATE usuarios SET admin=? WHERE id=?').run(b.admin ? 1 : 0, id);
    return send(res, 200, { ok: true });
  }
  if (p === '/api/import' && m === 'POST') {
    const b = await readBody(req);
    return send(res, 200, { ok: true, ...importBackup(b, me.id) });
  }
  if (p === '/api/export' && m === 'GET') {
    const docs = {}; db.prepare('SELECT path,data FROM docs').all().forEach(r => { docs[r.path] = JSON.parse(r.data); });
    const nome = 'organiza-backup-' + new Date().toISOString().slice(0, 10) + '.json';
    return send(res, 200, { app: 'organiza', versao: 1, gerado: new Date().toISOString(), docs }, { 'Content-Disposition': `attachment; filename="${nome}"` });
  }
  return send(res, 404, { erro: 'rota' });
}

/* ---------- arquivos estáticos ---------- */
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.json': 'application/json', '.webmanifest': 'application/manifest+json' };
const CSP = "default-src 'self'; script-src 'self' https://cdnjs.cloudflare.com; worker-src 'self' blob: https://cdnjs.cloudflare.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self' https://cdnjs.cloudflare.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'";
function staticFile(req, res, url) {
  let rel = decodeURIComponent(url.pathname); if (rel === '/') rel = '/index.html';
  const f = path.normalize(path.join(PUBLIC_DIR, rel));
  if (!f.startsWith(PUBLIC_DIR + path.sep)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (err, buf) => {
    if (err) { res.writeHead(404, { 'Content-Type': 'text/plain' }); return res.end('não encontrado'); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Cache-Control': rel === '/index.html' ? 'no-cache' : 'public, max-age=300',
      'Content-Security-Policy': CSP, 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'same-origin' });
    res.end(buf);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  try {
    if (url.pathname.startsWith('/api/')) return await api(req, res, url);
    if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); }
    staticFile(req, res, url);
  } catch (e) {
    if (!res.headersSent) send(res, e.code === 413 ? 413 : e.code === 400 ? 400 : 500, { erro: e.code === 413 ? 'grande' : e.code === 400 ? 'json' : 'interno' });
    if (!e.code) console.error(e);
  }
});
server.listen(PORT, () => console.log(`Organiza rodando na porta ${PORT} (dados em ${DATA_DIR})`));
