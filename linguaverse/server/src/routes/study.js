import { Router } from 'express';
import { db, todayStr } from '../db.js';
import { authRequired } from '../auth.js';
import { checkAndGrantBadges } from '../logic/badges.js';
import { publicUser } from '../auth.js';

const r = Router();
r.use(authRequired);

// 间隔重复间隔（分钟），phase 0..5
const SRS_MINUTES = [10, 60, 8 * 60, 24 * 60, 3 * 24 * 60, 7 * 24 * 60];

// ---------- 单词记忆 ----------
r.get('/vocab/queue', (req, res) => {
  const { lang, level } = req.query;
  const words = db.prepare('SELECT * FROM words WHERE lang=? AND level=?').all(lang, level);
  const ids = words.map(w => w.id);
  const states = new Map();
  if (ids.length) {
    db.prepare(`SELECT * FROM user_words WHERE user_id=? AND word_id IN (${ids.map(() => '?').join(',')})`)
      .all(req.user.id, ...ids).forEach(s => states.set(s.word_id, s));
  }
  const now = Date.now();
  const enriched = words.map(w => {
    const s = states.get(w.id);
    return {
      ...w,
      phase: s?.phase ?? -1,
      correct_count: s?.correct_count ?? 0,
      wrong_count: s?.wrong_count ?? 0,
      due: s ? (!s.next_review_at || new Date(s.next_review_at).getTime() <= now) : false,
    };
  });
  const review = enriched.filter(w => w.phase >= 0 && w.due);
  const fresh = enriched.filter(w => w.phase < 0);
  const queue = [...review, ...fresh].slice(0, 10);
  res.json({ queue, review_count: review.length, fresh_count: fresh.length, total: words.length });
});

r.post('/vocab/review', (req, res) => {
  const { word_id, correct } = req.body;
  const word = db.prepare('SELECT * FROM words WHERE id=?').get(word_id);
  if (!word) return res.status(404).json({ error: '单词不存在' });
  let state = db.prepare('SELECT * FROM user_words WHERE user_id=? AND word_id=?').get(req.user.id, word_id);
  if (!state) {
    db.prepare('INSERT INTO user_words (user_id, word_id) VALUES (?,?)').run(req.user.id, word_id);
    state = { phase: 0, correct_count: 0, wrong_count: 0 };
  }
  const phase = correct ? Math.min(state.phase + 1, 5) : Math.max(state.phase - 1, 0);
  const mins = SRS_MINUTES[Math.min(phase, 5)];
  const next = new Date(Date.now() + mins * 60000).toISOString();
  db.prepare(`UPDATE user_words SET phase=?, correct_count=correct_count+?, wrong_count=wrong_count+?, next_review_at=?, last_review_at=datetime('now') WHERE user_id=? AND word_id=?`)
    .run(phase, correct ? 1 : 0, correct ? 0 : 1, next, req.user.id, word_id);
  res.json({ phase, next_review_at: next, xp: correct ? 3 : 1 });
});

// ---------- 语法练习 ----------
r.get('/grammar/set', (req, res) => {
  const { lang, level } = req.query;
  const items = db.prepare('SELECT id, question, options FROM grammar_exercises WHERE lang=? AND level=?').all(lang, level);
  res.json({ items: shuffle(items).slice(0, 5) });
});

r.post('/grammar/check', (req, res) => {
  const { exercise_id, choice } = req.body;
  const ex = db.prepare('SELECT * FROM grammar_exercises WHERE id=?').get(exercise_id);
  if (!ex) return res.status(404).json({ error: '题目不存在' });
  const correct = Number(choice) === ex.answer_index;
  res.json({ correct, answer: ex.answer_index, explanation: ex.explanation, xp: correct ? 5 : 1 });
});

// ---------- 听力训练 ----------
r.get('/listening/set', (req, res) => {
  const { lang, level } = req.query;
  const items = db.prepare('SELECT id, title, script, questions FROM listening_exercises WHERE lang=? AND level=?').all(lang, level)
    .map(it => ({ ...it, questions: JSON.parse(it.questions).map(q => ({ q: q.q, options: q.options })) }));
  res.json({ items: shuffle(items).slice(0, 2) });
});

r.post('/listening/check', (req, res) => {
  const { exercise_id, question_index, choice } = req.body;
  const ex = db.prepare('SELECT * FROM listening_exercises WHERE id=?').get(exercise_id);
  if (!ex) return res.status(404).json({ error: '材料不存在' });
  const questions = JSON.parse(ex.questions);
  const q = questions[question_index];
  if (!q) return res.status(400).json({ error: '题目序号错误' });
  const correct = Number(choice) === q.answer;
  res.json({ correct, answer: q.answer, xp: correct ? 6 : 1 });
});

// ---------- 口语跟读 ----------
r.get('/speaking/set', (req, res) => {
  const { lang, level } = req.query;
  const items = db.prepare('SELECT id, sentence, reading, meaning, tip FROM speaking_exercises WHERE lang=? AND level=?').all(lang, level);
  res.json({ items: shuffle(items).slice(0, 3) });
});

// ---------- 学习会话上报 ----------
r.post('/session', (req, res) => {
  const { lang, module, xp, accuracy, items_count, correct_count, duration_sec } = req.body;
  if (!lang || !module) return res.status(400).json({ error: '参数不完整' });
  db.prepare('INSERT INTO study_sessions (user_id, lang, module, xp, accuracy, items_count, correct_count, duration_sec) VALUES (?,?,?,?,?,?,?,?)')
    .run(req.user.id, lang, module, xp | 0, Math.max(0, Math.min(100, accuracy | 0)), items_count | 0, correct_count | 0, duration_sec | 0);

  // 连续天数与经验
  const today = todayStr();
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  const user = db.prepare('SELECT * FROM users WHERE id=?').get(req.user.id);
  let streak = user.streak;
  if (user.last_active_date === today) streak = Math.max(streak, 1);
  else if (user.last_active_date === yesterday) streak += 1;
  else streak = 1;
  const newXp = user.xp + (xp | 0);
  db.prepare('UPDATE users SET xp=?, streak=?, best_streak=MAX(best_streak,?), last_active_date=? WHERE id=?')
    .run(newXp, streak, streak, today, req.user.id);

  const newBadges = checkAndGrantBadges(req.user.id);
  const fresh = db.prepare('SELECT * FROM users WHERE id=?').get(req.user.id);
  res.json({ user: publicUser(fresh), newBadges, xp_gained: xp | 0 });
});

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default r;
