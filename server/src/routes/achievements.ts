import { Router, Response } from 'express';
import { dbAll } from '../db';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();

router.get('/', authMiddleware, (req: AuthRequest, res: Response) => {
  const allAchievements = dbAll('SELECT * FROM achievements');
  const userAchievements = dbAll(`
    SELECT a.*, ua.earned_at
    FROM user_achievements ua
    JOIN achievements a ON ua.achievement_id = a.id
    WHERE ua.user_id = ?
  `, [req.userId!]) as any[];

  const earnedIds = new Set(userAchievements.map((a: any) => a.id));

  const enriched = (allAchievements as any[]).map((a: any) => {
    const earned = userAchievements.find((ua: any) => ua.id === a.id);
    return {
      ...a,
      earned: earnedIds.has(a.id),
      earned_at: earned?.earned_at || null,
    };
  });

  res.json({ achievements: enriched });
});

export default router;