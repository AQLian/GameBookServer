import { Router, Response } from 'express';
import { v4 as uuid } from 'uuid';
import { dbRun, dbGet, dbAll } from '../db';
import { authMiddleware, optionalAuth, AuthRequest } from '../middleware/auth';

const router = Router();

router.get('/posts', optionalAuth, (req: AuthRequest, res: Response) => {
  const { language, page = '1', limit = '10' } = req.query;
  const offset = (parseInt(page as string) - 1) * parseInt(limit as string);

  let query = `
    SELECT cp.*, u.username, u.avatar
    FROM community_posts cp
    JOIN users u ON cp.user_id = u.id
  `;
  const params: any[] = [];
  const conditions: string[] = [];

  if (language) {
    conditions.push('cp.language = ?');
    params.push(language);
  }

  if (conditions.length > 0) query += ' WHERE ' + conditions.join(' AND ');
  query += ' ORDER BY cp.created_at DESC LIMIT ? OFFSET ?';
  params.push(parseInt(limit as string), offset);

  const posts = dbAll(query, params);
  const total = (dbGet('SELECT COUNT(*) as count FROM community_posts') as any)?.count || 0;

  res.json({ posts, total, page: parseInt(page as string), totalPages: Math.ceil(total / parseInt(limit as string)) });
});

router.get('/posts/:id', optionalAuth, (req: AuthRequest, res: Response) => {
  const post = dbGet(`
    SELECT cp.*, u.username, u.avatar
    FROM community_posts cp
    JOIN users u ON cp.user_id = u.id
    WHERE cp.id = ?
  `, [req.params.id]) as any;

  if (!post) return res.status(404).json({ error: 'Post not found' });

  const comments = dbAll(`
    SELECT pc.*, u.username, u.avatar
    FROM post_comments pc
    JOIN users u ON pc.user_id = u.id
    WHERE pc.post_id = ?
    ORDER BY pc.created_at ASC
  `, [req.params.id]);

  // Count comments
  post.comments_count = comments.length;

  res.json({ post, comments });
});

router.post('/posts', authMiddleware, (req: AuthRequest, res: Response) => {
  const { title, content, language } = req.body;
  if (!title || !content) return res.status(400).json({ error: 'Title and content are required' });

  const id = uuid();
  dbRun('INSERT INTO community_posts (id, user_id, title, content, language) VALUES (?, ?, ?, ?, ?)',
    [id, req.userId!, title, content, language || '']);

  res.json({ post: { id, title, content, language, user_id: req.userId!, likes: 0, comments_count: 0, created_at: new Date().toISOString() } });
});

router.post('/posts/:id/comments', authMiddleware, (req: AuthRequest, res: Response) => {
  const { content } = req.body;
  if (!content) return res.status(400).json({ error: 'Content is required' });

  const id = uuid();
  dbRun('INSERT INTO post_comments (id, post_id, user_id, content) VALUES (?, ?, ?, ?)',
    [id, req.params.id, req.userId!, content]);

  dbRun('UPDATE community_posts SET comments_count = comments_count + 1 WHERE id = ?', [req.params.id]);

  res.json({ comment: { id, content, post_id: req.params.id, user_id: req.userId!, created_at: new Date().toISOString() } });
});

router.post('/posts/:id/like', authMiddleware, (req: AuthRequest, res: Response) => {
  dbRun('UPDATE community_posts SET likes = likes + 1 WHERE id = ?', [req.params.id]);
  const post = dbGet('SELECT likes FROM community_posts WHERE id = ?', [req.params.id]) as any;
  res.json({ likes: post.likes });
});

export default router;