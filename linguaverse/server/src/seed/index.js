import bcrypt from 'bcryptjs';
import { db } from '../db.js';
import {
  LANGS, COURSE_META, LESSON_TEMPLATES, WORDS, GRAMMAR, LISTENING,
  SPEAKING, BADGES, BOT_USERS, BOT_POSTS, BOT_COMMENTS, LEVEL_INFO,
} from './data.js';

export function seedIfEmpty() {
  const userCount = db.prepare('SELECT COUNT(*) AS c FROM users').get().c;
  if (userCount > 0) return;

  console.log('[seed] 初始化内容数据…');

  // 词库
  const insWord = db.prepare('INSERT INTO words (lang, level, term, reading, meaning, example, example_tr) VALUES (?,?,?,?,?,?,?)');
  for (const [lang, levels] of Object.entries(WORDS)) {
    for (const [level, list] of Object.entries(levels)) {
      for (const [term, reading, meaning, example, exampleTr] of list) {
        insWord.run(lang, level, term, reading, meaning, example, exampleTr);
      }
    }
  }

  // 语法
  const insGrammar = db.prepare('INSERT INTO grammar_exercises (lang, level, question, options, answer_index, explanation) VALUES (?,?,?,?,?,?)');
  for (const [lang, levels] of Object.entries(GRAMMAR)) {
    for (const [level, list] of Object.entries(levels)) {
      for (const [question, options, answer, explanation] of list) {
        insGrammar.run(lang, level, question, JSON.stringify(options), answer, explanation);
      }
    }
  }

  // 听力
  const insListening = db.prepare('INSERT INTO listening_exercises (lang, level, title, script, questions) VALUES (?,?,?,?,?)');
  for (const [lang, levels] of Object.entries(LISTENING)) {
    for (const [level, list] of Object.entries(levels)) {
      for (const item of list) {
        insListening.run(lang, level, item.title, item.script, JSON.stringify(item.questions));
      }
    }
  }

  // 口语
  const insSpeaking = db.prepare('INSERT INTO speaking_exercises (lang, level, sentence, reading, meaning, tip) VALUES (?,?,?,?,?,?)');
  for (const [lang, levels] of Object.entries(SPEAKING)) {
    for (const [level, list] of Object.entries(levels)) {
      for (const [sentence, reading, meaning, tip] of list) {
        insSpeaking.run(lang, level, sentence, reading, meaning, tip);
      }
    }
  }

  // 课程 + 课节
  const insCourse = db.prepare('INSERT INTO courses (lang, level, title, subtitle, description, sort) VALUES (?,?,?,?,?,?)');
  const insLesson = db.prepare('INSERT INTO lessons (course_id, title, type, sort, xp_reward) VALUES (?,?,?,?,?)');
  for (const lang of LANGS) {
    const levels = Object.keys(COURSE_META[lang.code]);
    levels.forEach((level, idx) => {
      const info = LEVEL_INFO[level];
      const { lastInsertRowid: courseId } = insCourse.run(
        lang.code, level, COURSE_META[lang.code][level],
        `${level} · ${info.title}`, info.desc, idx
      );
      LESSON_TEMPLATES.forEach((tpl, i) => {
        insLesson.run(courseId, tpl.title, tpl.type, i + 1, tpl.xp);
      });
    });
  }

  // 徽章
  const insBadge = db.prepare('INSERT INTO badges (code, name, icon, description, sort) VALUES (?,?,?,?,?)');
  for (const [code, name, icon, description, sort] of BADGES) insBadge.run(code, name, icon, description, sort);

  // 社区机器人用户（固定密码，仅用于展示）
  const insUser = db.prepare('INSERT INTO users (username, email, password_hash, avatar_hue, bio, is_bot, xp, streak) VALUES (?,?,?,?,?,?,?,?)');
  const hash = bcrypt.hashSync('bot-demo-123', 10);
  const botIds = [];
  for (const [name, hue, bio] of BOT_USERS) {
    const xp = 300 + Math.floor(Math.random() * 2400);
    const streak = 2 + Math.floor(Math.random() * 40);
    const { lastInsertRowid } = insUser.run(name, `${name}@bots.linguaverse.cn`, hash, hue, bio, 1, xp, streak);
    botIds.push(Number(lastInsertRowid));
  }

  // 机器人学习记录（制造排行榜数据）
  const insSession = db.prepare('INSERT INTO study_sessions (user_id, lang, module, xp, accuracy, items_count, correct_count, duration_sec, created_at) VALUES (?,?,?,?,?,?,?,?,?)');
  const modules = ['vocabulary', 'grammar', 'listening', 'speaking'];
  for (const id of botIds) {
    for (let i = 0; i < 10; i++) {
      const daysAgo = Math.floor(Math.random() * 14);
      const created = new Date(Date.now() - daysAgo * 86400000 - Math.random() * 43200000)
        .toISOString().replace('T', ' ').slice(0, 19);
      insSession.run(id, LANGS[Math.floor(Math.random() * 3)].code,
        modules[Math.floor(Math.random() * 4)],
        10 + Math.floor(Math.random() * 40),
        60 + Math.floor(Math.random() * 40),
        10, 8, 120 + Math.floor(Math.random() * 300), created);
    }
  }

  // 动态
  const insPost = db.prepare('INSERT INTO posts (user_id, content, lang_tag, created_at) VALUES (?,?,?,?)');
  const insLike = db.prepare('INSERT OR IGNORE INTO post_likes (post_id, user_id) VALUES (?,?)');
  const insComment = db.prepare('INSERT INTO comments (post_id, user_id, content, created_at) VALUES (?,?,?,?)');
  const postIds = [];
  BOT_POSTS.forEach(([content, tag], i) => {
    const userId = botIds[i % botIds.length];
    const hoursAgo = 2 + i * 9 + Math.floor(Math.random() * 6);
    const created = new Date(Date.now() - hoursAgo * 3600000).toISOString().replace('T', ' ').slice(0, 19);
    const { lastInsertRowid } = insPost.run(userId, content, tag, created);
    postIds.push(Number(lastInsertRowid));
  });
  // 点赞
  for (const pid of postIds) {
    const likeCount = 2 + Math.floor(Math.random() * 6);
    const shuffled = [...botIds].sort(() => Math.random() - 0.5).slice(0, likeCount);
    for (const uid of shuffled) insLike.run(pid, uid);
  }
  // 评论
  for (const [postId, userIdx, content] of BOT_COMMENTS) {
    insComment.run(postIds[postId - 1], botIds[userIdx - 1], content,
      new Date(Date.now() - Math.floor(Math.random() * 20) * 3600000).toISOString().replace('T', ' ').slice(0, 19));
  }

  console.log('[seed] 完成：3 语言 × 5 级课程、150 词、45 语法、30 听力、45 口语、12 徽章、8 位社区用户');
}
