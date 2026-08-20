import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles, BookOpen, Layers, BookMarked, Flame, FlameKindling, Star, Medal,
  Dumbbell, Target, MessageCircle, Heart, Lock, Zap, TrendingUp,
} from 'lucide-react';
import { api } from '../lib/api.js';
import { useAuth } from '../store/AuthContext.jsx';
import { Avatar } from '../components/ui.jsx';
import { Bar } from '../components/ui.jsx';

const ICONS = {
  Sparkles, BookOpen, Layers, BookMarked, Flame, FlameKindling, Star, Medal, Dumbbell, Target, MessageCircle, Heart,
};

export default function Achievements() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [overview, setOverview] = useState(null);

  useEffect(() => {
    api('/achievements', { token: localStorage.getItem('lv_token') }).then(setData).catch(() => {});
    api('/progress/overview', { token: localStorage.getItem('lv_token') }).then(setOverview).catch(() => {});
  }, []);

  if (!data) {
    return <div className="p-8"><div className="animate-pulse space-y-4 max-w-5xl"><div className="h-32 rounded-3xl bg-cream" /><div className="h-96 rounded-3xl bg-cream" /></div></div>;
  }

  const stats = [
    { icon: Zap, label: '累计经验', value: `${user.xp} XP` },
    { icon: Flame, label: '当前连胜', value: `${user.streak} 天` },
    { icon: TrendingUp, label: '最长连胜', value: `${user.best_streak} 天` },
    { icon: Layers, label: '掌握单词', value: `${overview?.words.mastered ?? '—'} 个` },
  ];

  return (
    <div className="p-5 lg:p-8 max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-display font-black text-3xl lg:text-4xl">成就墙</h1>
          <p className="text-ink-soft mt-2">
            已解锁 <b className="text-accent">{data.earned_count}</b> / {data.total} 枚徽章 —— 每个里程碑都值得被记住
          </p>
        </div>
        <Avatar name={user.username} hue={user.avatar_hue} size={56} />
      </motion.div>

      {/* 统计带 */}
      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="rounded-3xl border border-line bg-card p-5">
            <s.icon size={19} className="text-accent" />
            <p className="font-display font-black text-2xl mt-2.5">{s.value}</p>
            <p className="text-xs text-ink-faint mt-1">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* 徽章网格 */}
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.badges.map((b, i) => {
          const Icon = ICONS[b.icon] || Medal;
          return (
            <motion.div
              key={b.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: Math.min(i * 0.04, 0.4) }}
              className={`relative rounded-3xl border p-5 transition-all ${b.earned ? 'border-gold/40 bg-gradient-to-br from-gold-soft/60 to-card' : 'border-line bg-card'}`}
            >
              <div className="flex items-start gap-4">
                <span className={`grid place-items-center w-14 h-14 rounded-2xl shrink-0 ${b.earned ? 'bg-gold-soft text-gold' : 'bg-cream text-ink-faint'}`}>
                  {b.earned ? <Icon size={26} strokeWidth={1.7} /> : <Lock size={22} />}
                </span>
                <div className="flex-1 min-w-0">
                  <p className={`font-display font-bold ${b.earned ? 'text-lg' : 'text-lg text-ink-soft'}`}>{b.name}</p>
                  <p className="text-xs text-ink-faint mt-1 leading-relaxed">{b.description}</p>
                  {!b.earned && (
                    <div className="mt-3">
                      <div className="flex items-center justify-between text-[11px] text-ink-faint mb-1">
                        <span>进度</span>
                        <span>{b.current}/{b.target}</span>
                      </div>
                      <Bar value={(b.current / b.target) * 100} color="#b98a24" />
                    </div>
                  )}
                  {b.earned && (
                    <p className="text-[11px] text-gold mt-2 font-semibold">
                      {b.earned_at ? `${b.earned_at.slice(0, 10)} 解锁` : '已解锁'}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
