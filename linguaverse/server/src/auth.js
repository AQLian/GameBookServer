import jwt from 'jsonwebtoken';
import { db } from './db.js';

const SECRET = process.env.JWT_SECRET || 'linguaverse-dev-secret';

export function signToken(user) {
  return jwt.sign({ id: user.id, username: user.username }, SECRET, { expiresIn: '7d' });
}

export function verifyToken(token) {
  try { return jwt.verify(token, SECRET); } catch { return null; }
}

export function authRequired(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: '请先登录' });
  const payload = verifyToken(token);
  if (!payload) return res.status(401).json({ error: '登录已过期，请重新登录' });
  req.user = db.prepare('SELECT * FROM users WHERE id = ?').get(payload.id);
  if (!req.user) return res.status(401).json({ error: '账户不存在' });
  next();
}

export function publicUser(u) {
  if (!u) return null;
  const { password_hash, email, ...rest } = u;
  return { ...rest, email: maskEmail(email) };
}

function maskEmail(e) {
  if (!e) return '';
  const [name, domain] = e.split('@');
  const head = name.slice(0, 2);
  return `${head}${'*'.repeat(Math.max(name.length - 2, 1))}@${domain}`;
}
