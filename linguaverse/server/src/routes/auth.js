import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { db } from '../db.js';
import { signToken, authRequired, publicUser } from '../auth.js';
import { checkAndGrantBadges } from '../logic/badges.js';

const r = Router();

r.post('/register', (req, res) => {
  const { username, email, password, target_lang } = req.body || {};
  if (!username || !email || !password) return res.status(400).json({ error: '请填写完整的注册信息' });
  if (username.length < 2 || username.length > 20) return res.status(400).json({ error: '昵称长度需在 2–20 个字符之间' });
  if (!/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({ error: '邮箱格式不正确' });
  if (password.length < 6) return res.status(400).json({ error: '密码至少需要 6 位' });

  const exists = db.prepare('SELECT id FROM users WHERE username=? OR email=?').get(username, email);
  if (exists) return res.status(409).json({ error: '昵称或邮箱已被注册' });

  const hash = bcrypt.hashSync(password, 10);
  const avatarHue = Math.floor(Math.random() * 360);
  const info = db.prepare('INSERT INTO users (username, email, password_hash, avatar_hue, target_lang) VALUES (?,?,?,?,?)')
    .run(username, email, hash, avatarHue, ['en', 'ja', 'ko'].includes(target_lang) ? target_lang : 'en');
  const user = db.prepare('SELECT * FROM users WHERE id=?').get(info.lastInsertRowid);
  const newBadges = checkAndGrantBadges(user.id); // first_step 徽章
  res.json({ token: signToken(user), user: publicUser(user), newBadges });
});

r.post('/login', (req, res) => {
  const { identifier, password } = req.body || {};
  if (!identifier || !password) return res.status(400).json({ error: '请输入账号和密码' });
  const user = db.prepare('SELECT * FROM users WHERE username=? OR email=?').get(identifier, identifier);
  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    return res.status(401).json({ error: '账号或密码不正确' });
  }
  res.json({ token: signToken(user), user: publicUser(user) });
});

r.get('/me', authRequired, (req, res) => {
  res.json({ user: publicUser(req.user) });
});

r.put('/me', authRequired, (req, res) => {
  const { bio, daily_goal, target_lang, avatar_hue } = req.body || {};
  const allowed = [];
  const params = [];
  if (typeof bio === 'string' && bio.length <= 120) { allowed.push('bio=?'); params.push(bio); }
  if (Number.isInteger(daily_goal) && daily_goal >= 20 && daily_goal <= 300) { allowed.push('daily_goal=?'); params.push(daily_goal); }
  if (['en', 'ja', 'ko'].includes(target_lang)) { allowed.push('target_lang=?'); params.push(target_lang); }
  if (Number.isInteger(avatar_hue)) { allowed.push('avatar_hue=?'); params.push(((avatar_hue % 360) + 360) % 360); }
  if (allowed.length) {
    params.push(req.user.id);
    db.prepare(`UPDATE users SET ${allowed.join(', ')} WHERE id=?`).run(...params);
  }
  const user = db.prepare('SELECT * FROM users WHERE id=?').get(req.user.id);
  res.json({ user: publicUser(user) });
});

export default r;
