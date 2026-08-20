import { Router } from 'express';
import { db } from '../db.js';
import { authRequired } from '../auth.js';
import { badgeProgress } from '../logic/badges.js';

const r = Router();

r.get('/', authRequired, (req, res) => {
  const badges = db.prepare('SELECT * FROM badges ORDER BY sort').all();
  const owned = new Map(db.prepare('SELECT badge_id, earned_at FROM user_badges WHERE user_id=?').all(req.user.id).map(x => [x.badge_id, x.earned_at]));
  const items = badges.map(b => {
    const { current, target } = badgeProgress(req.user, b.code);
    const earned_at = owned.get(b.id) || null;
    return { ...b, earned: !!earned_at, earned_at, current: Math.min(current, target), target };
  });
  const earnedCount = items.filter(i => i.earned).length;
  res.json({ badges: items, earned_count: earnedCount, total: items.length });
});

export default r;
