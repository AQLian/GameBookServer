import initSqlJs, { Database as SqlJsDatabase } from 'sql.js';
import fs from 'fs';
import path from 'path';

const dbPath = path.join(__dirname, '..', 'data', 'lingua.db');
let db: SqlJsDatabase;

export async function initDB(): Promise<SqlJsDatabase> {
  const SQL = await initSqlJs();

  // Ensure data directory exists
  const dir = path.dirname(dbPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  // Load existing database or create new
  if (fs.existsSync(dbPath)) {
    const buffer = fs.readFileSync(dbPath);
    db = new SQL.Database(buffer);
  } else {
    db = new SQL.Database();
  }

  db.run('PRAGMA foreign_keys = ON');

  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      username TEXT UNIQUE NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      native_language TEXT DEFAULT 'en',
      target_language TEXT DEFAULT 'ja',
      level TEXT DEFAULT 'beginner',
      avatar TEXT DEFAULT '',
      bio TEXT DEFAULT '',
      created_at TEXT DEFAULT (datetime('now'))
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS courses (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      language TEXT NOT NULL,
      level TEXT NOT NULL,
      image_url TEXT DEFAULT '',
      color TEXT DEFAULT '#6366f1',
      total_lessons INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now'))
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS lessons (
      id TEXT PRIMARY KEY,
      course_id TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT DEFAULT '',
      type TEXT NOT NULL CHECK(type IN ('vocabulary','grammar','listening','speaking')),
      content TEXT DEFAULT '',
      order_num INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (course_id) REFERENCES courses(id)
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS exercises (
      id TEXT PRIMARY KEY,
      lesson_id TEXT NOT NULL,
      question TEXT NOT NULL,
      options TEXT DEFAULT '[]',
      correct_answer TEXT NOT NULL,
      explanation TEXT DEFAULT '',
      exercise_type TEXT DEFAULT 'multiple_choice',
      FOREIGN KEY (lesson_id) REFERENCES lessons(id)
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS user_progress (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      lesson_id TEXT NOT NULL,
      completed INTEGER DEFAULT 0,
      score REAL DEFAULT 0,
      completed_at TEXT,
      FOREIGN KEY (user_id) REFERENCES users(id),
      FOREIGN KEY (lesson_id) REFERENCES lessons(id),
      UNIQUE(user_id, lesson_id)
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS learning_paths (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      course_id TEXT NOT NULL,
      status TEXT DEFAULT 'recommended',
      priority INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id),
      FOREIGN KEY (course_id) REFERENCES courses(id)
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS achievements (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      icon TEXT DEFAULT '🏆',
      criteria TEXT NOT NULL,
      xp_reward INTEGER DEFAULT 100
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS user_achievements (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      achievement_id TEXT NOT NULL,
      earned_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id),
      FOREIGN KEY (achievement_id) REFERENCES achievements(id),
      UNIQUE(user_id, achievement_id)
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS community_posts (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      language TEXT DEFAULT '',
      likes INTEGER DEFAULT 0,
      comments_count INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id)
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS post_comments (
      id TEXT PRIMARY KEY,
      post_id TEXT NOT NULL,
      user_id TEXT NOT NULL,
      content TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (post_id) REFERENCES community_posts(id),
      FOREIGN KEY (user_id) REFERENCES users(id)
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS user_stats (
      user_id TEXT PRIMARY KEY,
      total_xp INTEGER DEFAULT 0,
      streak_days INTEGER DEFAULT 0,
      last_active TEXT,
      lessons_completed INTEGER DEFAULT 0,
      exercises_done INTEGER DEFAULT 0
    )
  `);

  // Seed achievements
  const achievementCount = db.exec('SELECT COUNT(*) as count FROM achievements');
  if (!achievementCount.length || achievementCount[0].values[0][0] === 0) {
    const achievements = [
      ['first_lesson', 'First Steps', 'Complete your first lesson', '🚀', 'complete_lessons:1', 50],
      ['five_lessons', 'Quick Learner', 'Complete 5 lessons', '📚', 'complete_lessons:5', 100],
      ['ten_lessons', 'Dedicated Student', 'Complete 10 lessons', '🎓', 'complete_lessons:10', 200],
      ['perfect_score', 'Perfect Score', 'Get 100% on any exercise', '💯', 'perfect_exercise:1', 150],
      ['streak_3', 'Consistent', '3-day learning streak', '🔥', 'streak:3', 100],
      ['streak_7', 'Unstoppable', '7-day learning streak', '⚡', 'streak:7', 300],
      ['vocab_master', 'Vocabulary Master', 'Complete 10 vocabulary lessons', '📖', 'vocab_lessons:10', 250],
      ['grammar_guru', 'Grammar Guru', 'Complete 10 grammar lessons', '✍️', 'grammar_lessons:10', 250],
      ['listener', 'Active Listener', 'Complete 10 listening exercises', '👂', 'listening_lessons:10', 250],
      ['speaker', 'Confident Speaker', 'Complete 10 speaking exercises', '🗣️', 'speaking_lessons:10', 250],
      ['community_contributor', 'Community Contributor', 'Create your first post', '💬', 'create_post:1', 100],
      ['social_butterfly', 'Social Butterfly', 'Comment on 5 posts', '🦋', 'comments:5', 150],
      ['polyglot', 'Polyglot in Progress', 'Study 3 different languages', '🌍', 'languages:3', 500],
      ['century', 'Century Milestone', 'Earn 1000 XP', '⭐', 'xp:1000', 500],
    ];
    const stmt = db.prepare('INSERT INTO achievements (id, name, description, icon, criteria, xp_reward) VALUES (?, ?, ?, ?, ?, ?)');
    for (const a of achievements) {
      stmt.run(a);
    }
    stmt.free();
  }

  saveDB();
  return db;
}

export function saveDB() {
  if (db) {
    const data = db.export();
    const buffer = Buffer.from(data);
    fs.writeFileSync(dbPath, buffer);
  }
}

// Helper functions for sql.js compatibility
export function dbAll(sql: string, params: any[] = []): any[] {
  const stmt = db.prepare(sql);
  if (params.length > 0) stmt.bind(params);
  const results: any[] = [];
  while (stmt.step()) {
    const row = stmt.getAsObject();
    results.push(row);
  }
  stmt.free();
  return results;
}

export function dbGet(sql: string, params: any[] = []): any | undefined {
  const results = dbAll(sql, params);
  return results.length > 0 ? results[0] : undefined;
}

export function dbRun(sql: string, params: any[] = []): void {
  db.run(sql, params);
  saveDB();
}

export function dbExec(sql: string): void {
  db.exec(sql);
  saveDB();
}

export default { initDB, saveDB, dbAll, dbGet, dbRun, dbExec };