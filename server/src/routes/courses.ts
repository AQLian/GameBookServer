import { Router, Response } from 'express';
import { dbAll, dbGet } from '../db';
import { AuthRequest } from '../middleware/auth';

const router = Router();

router.get('/', (req: AuthRequest, res: Response) => {
  const { language, level } = req.query;
  let query = 'SELECT * FROM courses';
  const params: any[] = [];
  const conditions: string[] = [];

  if (language) { conditions.push('language = ?'); params.push(language); }
  if (level) { conditions.push('level = ?'); params.push(level); }

  if (conditions.length > 0) query += ' WHERE ' + conditions.join(' AND ');
  query += ' ORDER BY created_at ASC';

  const courses = dbAll(query, params);
  res.json({ courses });
});

router.get('/:id', (req: AuthRequest, res: Response) => {
  const course = dbGet('SELECT * FROM courses WHERE id = ?', [req.params.id]) as any;
  if (!course) return res.status(404).json({ error: 'Course not found' });

  const lessons = dbAll('SELECT * FROM lessons WHERE course_id = ? ORDER BY order_num ASC', [req.params.id]) as any[];

  // Get user progress for each lesson if logged in
  let progressMap: Record<string, any> = {};
  if (req.userId) {
    const lessonIds = lessons.map((l: any) => l.id);
    if (lessonIds.length > 0) {
      const placeholders = lessonIds.map(() => '?').join(',');
      const progress = dbAll(
        `SELECT * FROM user_progress WHERE user_id = ? AND lesson_id IN (${placeholders})`,
        [req.userId, ...lessonIds]
      );
      for (const p of progress) {
        progressMap[p.lesson_id] = p;
      }
    }
  }

  const enrichedLessons = lessons.map((l: any) => ({
    ...l,
    progress: progressMap[l.id] || { completed: 0, score: 0 },
  }));

  res.json({ course, lessons: enrichedLessons });
});

router.get('/:id/lessons/:lessonId', (req: AuthRequest, res: Response) => {
  const lesson = dbGet('SELECT * FROM lessons WHERE id = ? AND course_id = ?', [req.params.lessonId, req.params.id]) as any;
  if (!lesson) return res.status(404).json({ error: 'Lesson not found' });

  const exercises = dbAll('SELECT * FROM exercises WHERE lesson_id = ?', [req.params.lessonId]) as any[];
  const parsedExercises = exercises.map((e: any) => ({
    ...e,
    options: JSON.parse(e.options),
  }));

  res.json({ lesson, exercises: parsedExercises });
});

export default router;