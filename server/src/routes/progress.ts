import { Router, Response } from 'express';
import { v4 as uuid } from 'uuid';
import { dbRun, dbGet, dbAll } from '../db';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();

router.use(authMiddleware);

router.post('/lessons/:lessonId/complete', (req: AuthRequest, res: Response) => {
  const { lessonId } = req.params;
  const { score } = req.body;
  const userId = req.userId!;

  const existing = dbGet('SELECT * FROM user_progress WHERE user_id = ? AND lesson_id = ?', [userId, lessonId]) as any;

  if (existing) {
    dbRun('UPDATE user_progress SET completed = 1, score = ?, completed_at = datetime(\'now\') WHERE id = ?',
      [score || 0, existing.id]);
  } else {
    dbRun('INSERT INTO user_progress (id, user_id, lesson_id, completed, score, completed_at) VALUES (?, ?, ?, 1, ?, datetime(\'now\'))',
      [uuid(), userId, lessonId, score || 0]);
  }

  // Update user stats
  const completedCount = dbGet('SELECT COUNT(*) as count FROM user_progress WHERE user_id = ? AND completed = 1', [userId]) as any;
  dbRun('UPDATE user_stats SET lessons_completed = ?, total_xp = total_xp + ?, exercises_done = exercises_done + 1, last_active = datetime(\'now\') WHERE user_id = ?',
    [completedCount.count, Math.round(score || 0) * 10, userId]);

  // Check and award achievements
  checkAchievements(userId);

  res.json({ message: 'Progress saved', completed: completedCount.count });
});

router.get('/stats', (req: AuthRequest, res: Response) => {
  const userId = req.userId!;
  const stats = dbGet('SELECT * FROM user_stats WHERE user_id = ?', [userId]) as any;

  const completedLessons = dbAll(`
    SELECT up.*, l.title, l.type, l.course_id, c.title as course_title, c.language
    FROM user_progress up
    JOIN lessons l ON up.lesson_id = l.id
    JOIN courses c ON l.course_id = c.id
    WHERE up.user_id = ? AND up.completed = 1
    ORDER BY up.completed_at DESC
  `, [userId]);

  const courseProgress = dbAll(`
    SELECT c.id, c.title, c.language, c.level, c.color, c.total_lessons,
      COUNT(CASE WHEN up.completed = 1 THEN 1 END) as completed_lessons
    FROM courses c
    LEFT JOIN lessons l ON l.course_id = c.id
    LEFT JOIN user_progress up ON up.lesson_id = l.id AND up.user_id = ?
    GROUP BY c.id
  `, [userId]);

  res.json({ stats: stats || { total_xp: 0, streak_days: 0, lessons_completed: 0, exercises_done: 0 }, completedLessons, courseProgress });
});

router.get('/learning-paths', (req: AuthRequest, res: Response) => {
  const userId = req.userId!;
  const paths = dbAll(`
    SELECT lp.*, c.title, c.description, c.language, c.level, c.image_url, c.color
    FROM learning_paths lp
    JOIN courses c ON lp.course_id = c.id
    WHERE lp.user_id = ?
    ORDER BY lp.priority ASC
  `, [userId]);

  // If no paths exist, generate recommendations
  if (paths.length === 0) {
    const user = dbGet('SELECT * FROM users WHERE id = ?', [userId]) as any;
    const userLevel = user?.level || 'beginner';
    const targetLang = user?.target_language || 'ja';

    const recommended = dbAll(
      'SELECT * FROM courses WHERE (language = ? OR level = ?) ORDER BY level = ? DESC, created_at ASC LIMIT 4',
      [targetLang, userLevel, userLevel]
    );

    for (let i = 0; i < recommended.length; i++) {
      dbRun('INSERT INTO learning_paths (id, user_id, course_id, status, priority) VALUES (?, ?, ?, ?, ?)',
        [uuid(), userId, recommended[i].id, 'recommended', i + 1]);
    }

    return res.json({ paths: recommended.map((c: any, idx: number) => ({ ...c, status: 'recommended', priority: idx + 1 })) });
  }

  res.json({ paths });
});

router.post('/learning-paths/generate', (req: AuthRequest, res: Response) => {
  const userId = req.userId!;
  const user = dbGet('SELECT * FROM users WHERE id = ?', [userId]) as any;

  // Clear existing paths
  dbRun('DELETE FROM learning_paths WHERE user_id = ?', [userId]);

  // Get completed lessons by type
  const completedTypes = dbAll(`
    SELECT l.type, COUNT(*) as count
    FROM user_progress up
    JOIN lessons l ON up.lesson_id = l.id
    WHERE up.user_id = ? AND up.completed = 1
    GROUP BY l.type
  `, [userId]) as any[];

  const typeCounts: Record<string, number> = {};
  for (const t of completedTypes) typeCounts[t.type] = t.count;

  // Determine weak areas
  const weakAreas = ['vocabulary', 'grammar', 'listening', 'speaking']
    .filter(type => (typeCounts[type] || 0) < 3);

  // Recommend courses based on weak areas and user level
  let query = 'SELECT * FROM courses WHERE 1=1';
  const params: any[] = [];
  if (user.target_language) { query += ' AND language = ?'; params.push(user.target_language); }
  query += ' ORDER BY level ASC LIMIT 4';

  const recommended = dbAll(query, params) as any[];

  for (let i = 0; i < recommended.length; i++) {
    dbRun('INSERT INTO learning_paths (id, user_id, course_id, status, priority) VALUES (?, ?, ?, ?, ?)',
      [uuid(), userId, recommended[i].id, 'recommended', i + 1]);
  }

  res.json({ paths: recommended, weakAreas });
});

function checkAchievements(userId: string) {
  const stats = dbGet('SELECT * FROM user_stats WHERE user_id = ?', [userId]) as any;
  if (!stats) return;

  const achievements = dbAll('SELECT * FROM achievements');
  const userAchievements = dbAll('SELECT achievement_id FROM user_achievements WHERE user_id = ?', [userId]);
  const earnedSet = new Set(userAchievements.map((a: any) => a.achievement_id));

  const completedLessons = dbGet('SELECT COUNT(*) as count FROM user_progress WHERE user_id = ? AND completed = 1', [userId]) as any;
  const completedByType = dbAll(`
    SELECT l.type, COUNT(*) as count
    FROM user_progress up
    JOIN lessons l ON up.lesson_id = l.id
    WHERE up.user_id = ? AND up.completed = 1
    GROUP BY l.type
  `, [userId]) as any[];

  const typeMap: Record<string, number> = {};
  for (const t of completedByType) typeMap[t.type] = t.count;

  const postCount = dbGet('SELECT COUNT(*) as count FROM community_posts WHERE user_id = ?', [userId]) as any;
  const commentCount = dbGet('SELECT COUNT(*) as count FROM post_comments WHERE user_id = ?', [userId]) as any;

  for (const ach of achievements) {
    if (earnedSet.has(ach.id)) continue;

    const [criteria, value] = ach.criteria.split(':');
    const threshold = parseInt(value);
    let earned = false;

    switch (criteria) {
      case 'complete_lessons':
        earned = completedLessons.count >= threshold;
        break;
      case 'vocab_lessons':
        earned = (typeMap['vocabulary'] || 0) >= threshold;
        break;
      case 'grammar_lessons':
        earned = (typeMap['grammar'] || 0) >= threshold;
        break;
      case 'listening_lessons':
        earned = (typeMap['listening'] || 0) >= threshold;
        break;
      case 'speaking_lessons':
        earned = (typeMap['speaking'] || 0) >= threshold;
        break;
      case 'streak':
        earned = (stats.streak_days || 0) >= threshold;
        break;
      case 'xp':
        earned = (stats.total_xp || 0) >= threshold;
        break;
      case 'create_post':
        earned = (postCount?.count || 0) >= threshold;
        break;
      case 'comments':
        earned = (commentCount?.count || 0) >= threshold;
        break;
    }

    if (earned) {
      dbRun('INSERT OR IGNORE INTO user_achievements (id, user_id, achievement_id) VALUES (?, ?, ?)',
        [uuid(), userId, ach.id]);
      dbRun('UPDATE user_stats SET total_xp = total_xp + ? WHERE user_id = ?', [ach.xp_reward, userId]);
    }
  }
}

export default router;