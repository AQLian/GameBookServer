import { Router } from 'express';
import { db } from '../db.js';
import { authRequired } from '../auth.js';
import { LANGS } from '../seed/data.js';

const r = Router();

r.get('/languages', (req, res) => res.json(LANGS));

// 课程列表（带当前用户进度）
r.get('/courses', authRequired, (req, res) => {
  const { lang } = req.query;
  const courses = db.prepare('SELECT * FROM courses WHERE lang=? ORDER BY sort').all(lang);
  const rows = courses.map(c => {
    const lessons = db.prepare('SELECT * FROM lessons WHERE course_id=? ORDER BY sort').all(c.id);
    const lessonIds = lessons.map(l => l.id);
    let completed = 0;
    if (lessonIds.length) {
      const marks = db.prepare(`SELECT lesson_id FROM user_lesson_progress WHERE user_id=? AND lesson_id IN (${lessonIds.map(() => '?').join(',')}) AND status='completed'`)
        .all(req.user.id, ...lessonIds);
      completed = marks.length;
    }
    return { ...c, lesson_count: lessons.length, completed, percent: lessons.length ? Math.round(completed / lessons.length * 100) : 0 };
  });
  res.json(rows);
});

r.get('/courses/:id', authRequired, (req, res) => {
  const course = db.prepare('SELECT * FROM courses WHERE id=?').get(req.params.id);
  if (!course) return res.status(404).json({ error: '课程不存在' });
  const lessons = db.prepare('SELECT * FROM lessons WHERE course_id=? ORDER BY sort').all(course.id)
    .map(l => {
      const p = db.prepare('SELECT * FROM user_lesson_progress WHERE user_id=? AND lesson_id=?').get(req.user.id, l.id);
      return { ...l, status: p?.status || 'locked', best_score: p?.best_score || 0 };
    });
  // 第一课永远解锁，其余完成前一课后解锁
  for (let i = 0; i < lessons.length; i++) {
    if (i === 0) {
      if (lessons[0].status === 'locked') lessons[0].status = 'available';
    } else {
      const prevDone = lessons[i - 1].status === 'completed';
      if (lessons[i].status === 'locked' && prevDone) lessons[i].status = 'available';
    }
  }
  const wordCount = db.prepare('SELECT COUNT(*) AS c FROM words WHERE lang=? AND level=?').get(course.lang, course.level).c;
  res.json({ course, lessons, wordCount });
});

// 课节内容
r.get('/lessons/:id', authRequired, (req, res) => {
  const lesson = db.prepare('SELECT * FROM lessons WHERE id=?').get(req.params.id);
  if (!lesson) return res.status(404).json({ error: '课节不存在' });
  const course = db.prepare('SELECT * FROM courses WHERE id=?').get(lesson.course_id);
  const { lang, level } = course;
  let items = [];

  if (lesson.type === 'vocabulary') {
    items = db.prepare('SELECT * FROM words WHERE lang=? AND level=?').all(lang, level);
  } else if (lesson.type === 'grammar') {
    items = db.prepare('SELECT id, lang, level, question, options FROM grammar_exercises WHERE lang=? AND level=?').all(lang, level);
  } else if (lesson.type === 'listening') {
    items = db.prepare('SELECT id, title, script, questions FROM listening_exercises WHERE lang=? AND level=?').all(lang, level)
      .map(it => ({ ...it, questions: JSON.parse(it.questions).map(q => ({ q: q.q, options: q.options })) }));
  } else if (lesson.type === 'speaking') {
    items = db.prepare('SELECT id, sentence, reading, meaning, tip FROM speaking_exercises WHERE lang=? AND level=?').all(lang, level);
  }
  res.json({ lesson, course, items });
});

export default r;
