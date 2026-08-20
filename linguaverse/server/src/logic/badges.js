import { db } from '../db.js';

// 徽章达成条件：返回某用户当前进度值
export function badgeProgress(user, code) {
  const uid = user.id;
  switch (code) {
    case 'first_step':
      return { current: 1, target: 1 };
    case 'first_lesson': {
      const c = db.prepare("SELECT COUNT(*) AS c FROM user_lesson_progress WHERE user_id=? AND status='completed'").get(uid).c;
      return { current: c, target: 1 };
    }
    case 'vocab_50':
    case 'vocab_200': {
      const target = code === 'vocab_50' ? 50 : 200;
      const c = db.prepare('SELECT COUNT(*) AS c FROM user_words WHERE user_id=? AND phase>=2').get(uid).c;
      return { current: c, target };
    }
    case 'streak_3':
    case 'streak_7':
      return { current: user.best_streak || 0, target: code === 'streak_3' ? 3 : 7 };
    case 'xp_500':
    case 'xp_2000':
      return { current: user.xp || 0, target: code === 'xp_500' ? 500 : 2000 };
    case 'all_module': {
      const c = db.prepare('SELECT COUNT(DISTINCT module) AS c FROM study_sessions WHERE user_id=?').get(uid).c;
      return { current: c, target: 4 };
    }
    case 'perfect_run': {
      const hit = db.prepare('SELECT COUNT(*) AS c FROM study_sessions WHERE user_id=? AND accuracy>=100 AND items_count>=5').get(uid).c;
      return { current: Math.min(hit, 1), target: 1 };
    }
    case 'social_star': {
      const c = db.prepare('SELECT COUNT(*) AS c FROM posts WHERE user_id=?').get(uid).c;
      return { current: c, target: 1 };
    }
    case 'popular_star': {
      const c = db.prepare('SELECT COUNT(*) AS c FROM post_likes pl JOIN posts p ON p.id=pl.post_id WHERE p.user_id=?').get(uid).c;
      return { current: c, target: 10 };
    }
    default:
      return { current: 0, target: 1 };
  }
}

// 检查并颁发新徽章，返回新获得列表
export function checkAndGrantBadges(userId) {
  const user = db.prepare('SELECT * FROM users WHERE id=?').get(userId);
  const badges = db.prepare('SELECT * FROM badges').all();
  const owned = new Set(db.prepare('SELECT badge_id FROM user_badges WHERE user_id=?').all(userId).map(r => r.badge_id));
  const fresh = [];
  for (const b of badges) {
    if (owned.has(b.id)) continue;
    const { current, target } = badgeProgress(user, b.code);
    if (current >= target) {
      db.prepare('INSERT OR IGNORE INTO user_badges (user_id, badge_id) VALUES (?,?)').run(userId, b.id);
      fresh.push(b);
    }
  }
  return fresh;
}
