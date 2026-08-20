import { Router } from 'express';
import { db } from '../db.js';
import { authRequired } from '../auth.js';

const r = Router();
r.use(authRequired);

// 定级测试题（每个难度抽取，共 6 题）
r.get('/placement-quiz', (req, res) => {
  const { lang } = req.query;
  const levels = ['A1', 'A2', 'B1', 'B2', 'C1'];
  const picks = [];
  for (const level of levels) {
    const rows = db.prepare('SELECT id, question, options, level FROM grammar_exercises WHERE lang=? AND level=?').all(lang, level);
    if (rows.length) picks.push(rows[Math.floor(Math.random() * rows.length)]);
  }
  res.json({ items: picks });
});

r.post('/placement', (req, res) => {
  const { lang, answers } = req.body; // answers: [{id, choice}]
  if (!lang || !Array.isArray(answers)) return res.status(400).json({ error: '参数不完整' });
  let correct = 0;
  for (const a of answers) {
    const ex = db.prepare('SELECT answer_index FROM grammar_exercises WHERE id=?').get(a.id);
    if (ex && Number(a.choice) === ex.answer_index) correct++;
  }
  const total = answers.length || 1;
  const ratio = correct / total;
  const level = ratio >= 0.85 ? 'C1' : ratio >= 0.65 ? 'B2' : ratio >= 0.45 ? 'B1' : ratio >= 0.25 ? 'A2' : 'A1';
  db.prepare(`INSERT INTO placements (user_id, lang, level, score) VALUES (?,?,?,?)
    ON CONFLICT(user_id, lang) DO UPDATE SET level=excluded.level, score=excluded.score, created_at=datetime('now')`)
    .run(req.user.id, lang, level, Math.round(ratio * 100));
  res.json({ correct, total, level, score: Math.round(ratio * 100) });
});

// 个性化学习路径
r.get('/path', (req, res) => {
  const uid = req.user.id;
  const placements = db.prepare('SELECT * FROM placements WHERE user_id=?').all(uid);
  const placementMap = Object.fromEntries(placements.map(p => [p.lang, p]));
  const langsToPlan = [req.user.target_lang, ...['en', 'ja', 'ko'].filter(l => l !== req.user.target_lang && placementMap[l])].slice(0, 2);

  const tasks = [];
  const sessionRows = db.prepare('SELECT * FROM study_sessions WHERE user_id=?').all(uid);

  for (const lang of langsToPlan) {
    const placement = placementMap[lang];
    const langName = { en: '英语', ja: '日语', ko: '韩语' }[lang];

    if (!placement) {
      tasks.push({
        type: 'placement', lang, level: null,
        title: `${langName}分级定级测试`,
        reason: '尚未定级，测一测找到适合你的起点',
        estimate_min: 3, xp: 15, target_id: null,
      });
      continue;
    }

    // 该语言当前级别课程中第一个未完成的课节
    const course = db.prepare('SELECT * FROM courses WHERE lang=? AND level=? ORDER BY sort LIMIT 1').get(lang, placement.level);
    if (course) {
      const lessons = db.prepare('SELECT * FROM lessons WHERE course_id=? ORDER BY sort').all(course.id);
      const progressRows = db.prepare(`SELECT lesson_id, status FROM user_lesson_progress WHERE user_id=? AND lesson_id IN (${lessons.map(() => '?').join(',') || 'NULL'})`).all(uid, ...lessons.map(l => l.id));
      const doneSet = new Set(progressRows.filter(p => p.status === 'completed').map(p => p.lesson_id));
      const next = lessons.find(l => !doneSet.has(l.id));
      if (next) {
        tasks.push({
          type: 'lesson', lang, level: placement.level,
          title: `${course.title.split('·')[0].trim()} · ${next.title}`,
          reason: `位于你的 ${placement.level} 级别路径上`,
          estimate_min: 8, xp: next.xp_reward, target_id: next.id,
        });
      } else {
        // 该级别已完成，推荐升级
        const order = ['A1', 'A2', 'B1', 'B2', 'C1'];
        const idx = order.indexOf(placement.level);
        if (idx < order.length - 1) {
          const nextLevel = order[idx + 1];
          const nextCourse = db.prepare('SELECT * FROM courses WHERE lang=? AND level=? LIMIT 1').get(lang, nextLevel);
          tasks.push({
            type: 'level_up', lang, level: nextLevel,
            title: `解锁 ${langName} ${nextLevel} · ${nextCourse?.title || ''}`,
            reason: `已通关 ${placement.level} 全部课节，测试一下进入下一级`,
            estimate_min: 3, xp: 15, target_id: null,
          });
        }
      }
    }

    // 薄弱模块加练（仅统计该语言）
    const mods = ['grammar', 'listening', 'speaking'];
    const modAcc = mods.map(m => {
      const rows = sessionRows.filter(s => s.lang === lang && s.module === m);
      return { m, count: rows.length, acc: rows.length ? rows.reduce((a, s) => a + s.accuracy, 0) / rows.length : null };
    }).filter(x => x.count >= 2);
    if (modAcc.length >= 2) {
      const weakest = modAcc.sort((a, b) => a.acc - b.acc)[0];
      const moduleName = { vocabulary: '单词记忆', grammar: '语法练习', listening: '听力训练', speaking: '口语跟读' }[weakest.m];
      tasks.push({
        type: 'drill', lang, level: placement.level,
        title: `${moduleName} · 定向加练`,
        reason: `${moduleName}平均正确率 ${Math.round(weakest.acc)}%，建议重点巩固`,
        estimate_min: 6, xp: 20, target_id: weakest.m,
      });
    }

    // 到期单词复习
    const dueCount = db.prepare("SELECT COUNT(*) AS c FROM user_words uw JOIN words w ON w.id=uw.word_id WHERE uw.user_id=? AND w.lang=? AND uw.next_review_at IS NOT NULL AND uw.next_review_at<=datetime('now')").get(uid, lang).c;
    if (dueCount >= 3) {
      tasks.push({
        type: 'review', lang, level: placement.level,
        title: `${langName}单词复习 · ${dueCount} 个到期`,
        reason: '间隔重复记忆曲线显示，今天正是最佳复习时机',
        estimate_min: 5, xp: 15, target_id: null,
      });
    }
  }

  // 全局：今日目标进度
  const todayXp = sessionRows.filter(s => s.created_at.slice(0, 10) === new Date().toISOString().slice(0, 10)).reduce((a, s) => a + s.xp, 0);
  if (todayXp < req.user.daily_goal) {
    tasks.push({
      type: 'goal', lang: req.user.target_lang, level: null,
      title: `冲刺今日目标 · 还差 ${req.user.daily_goal - todayXp} XP`,
      reason: '完成任意模块即可累积，连续学习保持连胜',
      estimate_min: 5, xp: req.user.daily_goal - todayXp, target_id: null,
    });
  }

  res.json({ tasks: tasks.slice(0, 6), today_xp: todayXp, daily_goal: req.user.daily_goal });
});

export default r;
