import { Router } from 'express';
import { db, todayStr } from '../db.js';
import { authRequired } from '../auth.js';

const r = Router();

// 课节完成上报
r.post('/lesson', authRequired, (req, res) => {
  const { lesson_id, score } = req.body;
  const lesson = db.prepare('SELECT * FROM lessons WHERE id=?').get(lesson_id);
  if (!lesson) return res.status(404).json({ error: '课节不存在' });
  const existing = db.prepare('SELECT * FROM user_lesson_progress WHERE user_id=? AND lesson_id=?').get(req.user.id, lesson_id);
  const status = score >= 60 ? 'completed' : 'in_progress';
  const best = Math.max(existing?.best_score || 0, score | 0);
  if (existing) {
    db.prepare('UPDATE user_lesson_progress SET status=?, best_score=?, updated_at=datetime("now") WHERE user_id=? AND lesson_id=?')
      .run(status, best, req.user.id, lesson_id);
  } else {
    db.prepare('INSERT INTO user_lesson_progress (user_id, lesson_id, status, best_score) VALUES (?,?,?,?)')
      .run(req.user.id, lesson_id, status, best);
  }
  res.json({ status, best_score: best });
});

// 学习总览
r.get('/overview', authRequired, (req, res) => {
  const uid = req.user.id;
  const today = todayStr();

  const sessions = db.prepare('SELECT * FROM study_sessions WHERE user_id=? ORDER BY created_at DESC').all(uid);
  const todayXp = sessions.filter(s => s.created_at.slice(0, 10) === today).reduce((a, s) => a + s.xp, 0);

  // 近 7 天 XP 曲线
  const week = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10);
    const xp = sessions.filter(s => s.created_at.slice(0, 10) === d).reduce((a, s) => a + s.xp, 0);
    week.push({ date: d.slice(5).replace('-', '/'), xp });
  }

  // 模块正确率
  const moduleStats = ['vocabulary', 'grammar', 'listening', 'speaking'].map(m => {
    const rows = sessions.filter(s => s.module === m);
    const acc = rows.length ? Math.round(rows.reduce((a, s) => a + s.accuracy, 0) / rows.length) : 0;
    return { module: m, count: rows.length, accuracy: acc };
  });

  // 语言 XP 分布
  const langStats = ['en', 'ja', 'ko'].map(l => ({
    lang: l,
    xp: sessions.filter(s => s.lang === l).reduce((a, s) => a + s.xp, 0),
  }));

  const wordsMastered = db.prepare('SELECT COUNT(*) AS c FROM user_words WHERE user_id=? AND phase>=2').get(uid).c;
  const wordsLearning = db.prepare('SELECT COUNT(*) AS c FROM user_words WHERE user_id=? AND phase>=0 AND phase<2').get(uid).c;
  const lessonsDone = db.prepare("SELECT COUNT(*) AS c FROM user_lesson_progress WHERE user_id=? AND status='completed'").get(uid).c;
  const dueReviews = db.prepare("SELECT COUNT(*) AS c FROM user_words WHERE user_id=? AND next_review_at IS NOT NULL AND next_review_at<=datetime('now')").get(uid).c;

  // 各语言水平（定级测试或推算）
  const placements = db.prepare('SELECT * FROM placements WHERE user_id=?').all(uid);

  res.json({
    today_xp: todayXp,
    daily_goal: req.user.daily_goal,
    week,
    moduleStats,
    langStats,
    words: { mastered: wordsMastered, learning: wordsLearning, due: dueReviews },
    lessons_done: lessonsDone,
    sessions_count: sessions.length,
    recent: sessions.slice(0, 8),
    placements,
  });
});

export default r;
