import { Router, Response } from 'express';
import bcrypt from 'bcryptjs';
import { v4 as uuid } from 'uuid';
import { dbRun, dbGet, dbAll } from '../db';
import { generateToken, authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();

router.post('/register', (req: AuthRequest, res: Response) => {
  const { username, email, password, native_language, target_language } = req.body;
  if (!username || !email || !password) {
    return res.status(400).json({ error: 'Username, email, and password are required' });
  }

  const existing = dbGet('SELECT id FROM users WHERE email = ? OR username = ?', [email, username]);
  if (existing) {
    return res.status(409).json({ error: 'User with this email or username already exists' });
  }

  const id = uuid();
  const password_hash = bcrypt.hashSync(password, 10);
  dbRun('INSERT INTO users (id, username, email, password_hash, native_language, target_language) VALUES (?, ?, ?, ?, ?, ?)',
    [id, username, email, password_hash, native_language || 'en', target_language || 'ja']);

  dbRun('INSERT INTO user_stats (user_id) VALUES (?)', [id]);

  const token = generateToken(id);
  res.json({ token, user: { id, username, email, native_language, target_language, level: 'beginner' } });
});

router.post('/login', (req: AuthRequest, res: Response) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const user = dbGet('SELECT * FROM users WHERE email = ?', [email]) as any;
  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  const token = generateToken(user.id);
  res.json({
    token,
    user: {
      id: user.id, username: user.username, email: user.email,
      native_language: user.native_language, target_language: user.target_language,
      level: user.level, avatar: user.avatar, bio: user.bio,
    },
  });
});

router.get('/me', authMiddleware, (req: AuthRequest, res: Response) => {
  const user = dbGet('SELECT * FROM users WHERE id = ?', [req.userId!]) as any;
  if (!user) return res.status(404).json({ error: 'User not found' });

  const stats = dbGet('SELECT * FROM user_stats WHERE user_id = ?', [req.userId!]) as any;

  res.json({
    user: {
      id: user.id, username: user.username, email: user.email,
      native_language: user.native_language, target_language: user.target_language,
      level: user.level, avatar: user.avatar, bio: user.bio,
    },
    stats: stats || { total_xp: 0, streak_days: 0, lessons_completed: 0, exercises_done: 0 },
  });
});

router.put('/profile', authMiddleware, (req: AuthRequest, res: Response) => {
  const { username, avatar, bio, native_language, target_language } = req.body;
  const updates: string[] = [];
  const values: any[] = [];

  if (username !== undefined) { updates.push('username = ?'); values.push(username); }
  if (avatar !== undefined) { updates.push('avatar = ?'); values.push(avatar); }
  if (bio !== undefined) { updates.push('bio = ?'); values.push(bio); }
  if (native_language !== undefined) { updates.push('native_language = ?'); values.push(native_language); }
  if (target_language !== undefined) { updates.push('target_language = ?'); values.push(target_language); }

  if (updates.length > 0) {
    values.push(req.userId!);
    dbRun(`UPDATE users SET ${updates.join(', ')} WHERE id = ?`, values);
  }

  res.json({ message: 'Profile updated' });
});

export default router;