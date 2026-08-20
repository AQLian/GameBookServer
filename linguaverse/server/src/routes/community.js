import { Router } from 'express';
import { db } from '../db.js';
import { authRequired, publicUser } from '../auth.js';
import { checkAndGrantBadges } from '../logic/badges.js';

const r = Router();

const authorSelect = `
  SELECT p.id, p.content, p.lang_tag, p.created_at,
         u.id AS author_id, u.username AS author_name, u.avatar_hue, u.xp AS author_xp,
         u.is_bot AS author_is_bot,
         (SELECT COUNT(*) FROM post_likes pl WHERE pl.post_id = p.id) AS like_count,
         (SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id) AS comment_count
  FROM posts p JOIN users u ON u.id = p.user_id`;

r.get('/posts', (req, res) => {
  const { tag, user_id } = req.query;
  let rows;
  if (tag && tag !== 'all') rows = db.prepare(`${authorSelect} WHERE p.lang_tag=? ORDER BY p.created_at DESC LIMIT 50`).all(tag);
  else rows = db.prepare(`${authorSelect} ORDER BY p.created_at DESC LIMIT 50`).all();

  const me = res.locals?.user?.id ?? null;
  let likedSet = new Set();
  let myComments = {};
  const auth = req.headers.authorization;
  if (auth && auth.startsWith('Bearer ')) {
    try {
      const payload = JSON.parse(Buffer.from(auth.slice(7).split('.')[1], 'base64').toString());
      const uid = payload.id;
      likedSet = new Set(db.prepare('SELECT post_id FROM post_likes WHERE user_id=?').all(uid).map(x => x.post_id));
      for (const p of rows) {
        const cs = db.prepare('SELECT c.id, c.content, c.created_at, u.username, u.avatar_hue FROM comments c JOIN users u ON u.id=c.user_id WHERE c.post_id=? ORDER BY c.created_at ASC LIMIT 3').all(p.id);
        myComments[p.id] = cs;
      }
    } catch { /* token 无效时忽略 */ }
  }

  const posts = rows.map(p => ({
    ...p,
    liked_by_me: likedSet.has(p.id),
    comments: myComments[p.id] || [],
  }));
  res.json({ posts });
});

r.post('/posts', authRequired, (req, res) => {
  const { content, lang_tag } = req.body;
  if (!content || !content.trim()) return res.status(400).json({ error: '内容不能为空' });
  if (content.length > 500) return res.status(400).json({ error: '内容太长了（500 字以内）' });
  const tag = ['all', 'en', 'ja', 'ko'].includes(lang_tag) ? lang_tag : 'all';
  const { lastInsertRowid } = db.prepare('INSERT INTO posts (user_id, content, lang_tag) VALUES (?,?,?)').run(req.user.id, content.trim(), tag);
  const newBadges = checkAndGrantBadges(req.user.id); // social_star
  res.json({ id: Number(lastInsertRowid), newBadges });
});

r.post('/posts/:id/like', authRequired, (req, res) => {
  const pid = Number(req.params.id);
  const post = db.prepare('SELECT * FROM posts WHERE id=?').get(pid);
  if (!post) return res.status(404).json({ error: '动态不存在' });
  const existing = db.prepare('SELECT 1 FROM post_likes WHERE post_id=? AND user_id=?').get(pid, req.user.id);
  if (existing) {
    db.prepare('DELETE FROM post_likes WHERE post_id=? AND user_id=?').run(pid, req.user.id);
    res.json({ liked: false });
  } else {
    db.prepare('INSERT INTO post_likes (post_id, user_id) VALUES (?,?)').run(pid, req.user.id);
    const newBadges = checkAndGrantBadges(post.user_id === req.user.id ? req.user.id : post.user_id); // popular_star（被赞者）
    res.json({ liked: true, newBadges: req.user.id === post.user_id ? newBadges : [] });
  }
});

r.post('/posts/:id/comments', authRequired, (req, res) => {
  const pid = Number(req.params.id);
  const { content } = req.body;
  if (!content || !content.trim()) return res.status(400).json({ error: '评论不能为空' });
  if (content.length > 200) return res.status(400).json({ error: '评论太长了（200 字以内）' });
  const post = db.prepare('SELECT * FROM posts WHERE id=?').get(pid);
  if (!post) return res.status(404).json({ error: '动态不存在' });
  db.prepare('INSERT INTO comments (post_id, user_id, content) VALUES (?,?,?)').run(pid, req.user.id, content.trim());
  res.json({ ok: true });
});

// 排行榜
r.get('/leaderboard', (req, res) => {
  const rows = db.prepare('SELECT id, username, avatar_hue, xp, streak, is_bot, bio FROM users WHERE is_bot=1 OR xp>0 ORDER BY xp DESC LIMIT 10').all();
  res.json(rows.map((u, i) => ({ rank: i + 1, ...u })));
});

export default r;
