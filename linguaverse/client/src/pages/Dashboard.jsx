import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis } from 'recharts';
import {
  Flame, Zap, ArrowRight, ArrowUpRight, Layers, BookOpenCheck, CalendarCheck, Target, Clock3,
} from 'lucide-react';
import { useAuth } from '../store/AuthContext.jsx';
import { api } from '../lib/api.js';
import { Ring, Bar, LevelPill } from '../components/ui.jsx';
import { MODULE_NAMES, LANG_NAMES } from '../lib/constants.js';
import { timeAgo } from '../lib/constants.js';

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
};

export default function Dashboard() {
  const { user } = useAuth();
  const nav = useNavigate();
  const [overview, setOverview] = useState(null);
  const [path, setPath] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('lv_token');
    api('/progress/overview', { token }).then(setOverview).catch(() => {});
    api('/recommend/path', { token }).then(setPath).catch(() => {});
  }, []);

  if (!overview) {
    return <div className="p-8"><div className="animate-pulse space-y-4 max-w-5xl"><div className="h-40 rounded-3xl bg-cream" /><div className="h-64 rounded-3xl bg-cream" /></div></div>;
  }

  const goalPct = Math.min(100, Math.round((overview.today_xp / overview.daily_goal) * 100));
  const hour = new Date().getHours();
  const greet = hour < 6 ? '夜深了' : hour < 12 ? '早上好' : hour < 18 ? '下午好' : '晚上好';
  const maxWeek = Math.max(...overview.week.map((w) => w.xp), 10);

  return (
    <div className="p-5 lg:p-8 max-w-6xl mx-auto space-y-6">
      {/* 问候 + 每日目标 */}
      <motion.div {...fadeUp} className="flex flex-wrap items-center justify-between gap-5">
        <div>
          <h1 className="font-display font-black text-3xl lg:text-4xl">{greet}，{user.username}</h1>
          <p className="text-ink-soft mt-1.5">
            {goalPct >= 100 ? '今日目标已达成，连胜稳了！' : `距离今日目标还差 ${overview.daily_goal - overview.today_xp} XP`}
          </p>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2.5">
            <span className="grid place-items-center w-11 h-11 rounded-2xl bg-accent-soft text-accent"><Flame size={21} /></span>
            <div><p className="font-display font-black text-xl leading-none">{user.streak}</p><p className="text-xs text-ink-faint">天连胜</p></div>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="grid place-items-center w-11 h-11 rounded-2xl bg-gold-soft text-gold"><Zap size={21} /></span>
            <div><p className="font-display font-black text-xl leading-none">{user.xp}</p><p className="text-xs text-ink-faint">总经验</p></div>
          </div>
          <Ring value={goalPct} size={72} stroke={8}>
            <div className="text-center">
              <p className="font-display font-black text-sm leading-none">{overview.today_xp}</p>
              <p className="text-[9px] text-ink-faint">/{overview.daily_goal}</p>
            </div>
          </Ring>
        </div>
      </motion.div>

      {/* 今日路径 + 周曲线 */}
      <div className="grid lg:grid-cols-5 gap-6">
        {/* 今日推荐 */}
        <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.05 }} className="lg:col-span-3 rounded-3xl border border-line bg-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display font-bold text-xl">今日学习路径</h2>
              <p className="text-xs text-ink-faint mt-1">根据你的进度与薄弱项，每天动态生成</p>
            </div>
            <Link to="/app/path" className="text-sm text-accent font-semibold flex items-center gap-1 hover:underline">
              全部 <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="mt-5 space-y-3">
            {(path?.tasks || []).slice(0, 4).map((t, i) => (
              <TaskRow key={i} task={t} onClick={() => routeTask(t, nav)} />
            ))}
            {!path?.tasks?.length && <p className="text-sm text-ink-faint py-6 text-center">今日任务已完成，去 <Link to="/app/practice" className="text-accent underline">自由练习</Link> 加练吧</p>}
          </div>
        </motion.div>

        {/* 本周曲线 */}
        <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.1 }} className="lg:col-span-2 rounded-3xl border border-line bg-card p-6">
          <h2 className="font-display font-bold text-xl">本周 XP 曲线</h2>
          <p className="text-xs text-ink-faint mt-1">最近 7 天学习产出</p>
          <div className="mt-4 h-44">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={overview.week} margin={{ top: 5, right: 5, bottom: 0, left: 5 }}>
                <defs>
                  <linearGradient id="xpGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#c9401a" stopOpacity={0.28} />
                    <stop offset="100%" stopColor="#c9401a" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#8a8375' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: '1px solid #e5dfce', fontSize: 12 }}
                  formatter={(v) => [`${v} XP`, '经验值']}
                />
                <Area type="monotone" dataKey="xp" stroke="#c9401a" strokeWidth={2.2} fill="url(#xpGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 flex items-center justify-between text-xs text-ink-faint">
            <span>周峰值 {maxWeek} XP</span>
            <span className="flex items-center gap-1"><CalendarCheck size={13} /> 坚持 {user.streak} 天</span>
          </div>
        </motion.div>
      </div>

      {/* 数据行 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Layers, label: '已掌握单词', value: overview.words.mastered, sub: `${overview.words.learning} 个巩固中 · ${overview.words.due} 个待复习`, to: '/app/practice/vocabulary' },
          { icon: BookOpenCheck, label: '完成课节', value: overview.lessons_done, sub: `${overview.sessions_count} 次练习`, to: '/app/courses' },
          { icon: Target, label: '模块正确率', value: `${avgAccuracy(overview.moduleStats)}%`, sub: '四模块综合', to: '/app/practice' },
          { icon: Clock3, label: '定级语言', value: overview.placements.length ? overview.placements.length : '—', sub: overview.placements.map((p) => `${LANG_NAMES[p.lang]} ${p.level}`).join(' · ') || '尚未定级，去做定级测试', to: '/app/path' },
        ].map((s, i) => (
          <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.12 + i * 0.05 }} key={s.label}>
            <Link to={s.to} className="block rounded-3xl border border-line bg-card p-5 hover:border-accent/40 transition-colors group h-full">
              <s.icon size={20} className="text-accent" />
              <p className="font-display font-black text-3xl mt-3 tabular-nums">{s.value}</p>
              <p className="text-sm font-medium mt-1">{s.label}</p>
              <p className="text-xs text-ink-faint mt-1.5 leading-relaxed line-clamp-2">{s.sub}</p>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* 模块正确率 + 最近练习 */}
      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div {...fadeUp} className="rounded-3xl border border-line bg-card p-6">
          <h2 className="font-display font-bold text-xl">模块掌握度</h2>
          <p className="text-xs text-ink-faint mt-1">练习次数越多，数据越准</p>
          <div className="mt-6 space-y-5">
            {overview.moduleStats.map((m) => (
              <div key={m.module}>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="font-medium">{MODULE_NAMES[m.module]}</span>
                  <span className="text-ink-faint">{m.count > 0 ? `${m.accuracy}% · ${m.count} 次` : '未练习'}</span>
                </div>
                <Bar value={m.count > 0 ? m.accuracy : 0} color={m.accuracy >= 70 ? '#2e7d5b' : m.accuracy >= 40 ? '#b98a24' : '#c9401a'} />
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.06 }} className="rounded-3xl border border-line bg-card p-6">
          <h2 className="font-display font-bold text-xl">最近练习</h2>
          <p className="text-xs text-ink-faint mt-1">最新的学习足迹</p>
          <div className="mt-5 divide-y divide-line">
            {overview.recent.length ? overview.recent.map((s, i) => (
              <div key={i} className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="grid place-items-center w-9 h-9 rounded-xl bg-cream text-ink-soft text-xs font-bold shrink-0">{LANG_NAMES[s.lang]?.[0] ?? '?'}</span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{MODULE_NAMES[s.module] || s.module}</p>
                    <p className="text-xs text-ink-faint">{timeAgo(s.created_at)} · {LANG_NAMES[s.lang]}</p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-semibold text-accent">+{s.xp} XP</p>
                  <p className="text-xs text-ink-faint">正确率 {s.accuracy}%</p>
                </div>
              </div>
            )) : <p className="text-sm text-ink-faint py-8 text-center">还没有练习记录，从今日路径开始第一课吧</p>}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function TaskRow({ task, onClick }) {
  const { icon, tone } = taskStyle(task);
  const Icon = icon;
  return (
    <motion.button
      whileHover={{ x: 3 }}
      onClick={onClick}
      className="w-full flex items-center gap-4 rounded-2xl border border-line px-4 py-3.5 hover:border-accent/50 hover:bg-accent-soft/20 transition-colors text-left"
    >
      <span className={`grid place-items-center w-10 h-10 rounded-xl shrink-0 ${tone}`}><Icon size={18} /></span>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-sm truncate">{task.title}</p>
        <p className="text-xs text-ink-faint truncate mt-0.5">{task.reason}</p>
      </div>
      <div className="text-right shrink-0">
        <p className="text-xs font-bold text-accent">+{task.xp} XP</p>
        <p className="text-[11px] text-ink-faint">约 {task.estimate_min} 分钟</p>
      </div>
      <ArrowRight size={16} className="text-ink-faint shrink-0" />
    </motion.button>
  );
}

function taskStyle(task) {
  switch (task.type) {
    case 'placement': return { icon: Target, tone: 'bg-gold-soft text-gold' };
    case 'lesson': return { icon: BookOpenCheck, tone: 'bg-accent-soft text-accent' };
    case 'review': return { icon: Layers, tone: 'bg-tea-soft text-tea' };
    case 'drill': return { icon: Zap, tone: 'bg-accent-soft text-accent' };
    case 'level_up': return { icon: ArrowUpRight, tone: 'bg-gold-soft text-gold' };
    default: return { icon: Target, tone: 'bg-cream text-ink-soft' };
  }
}

function routeTask(task, nav) {
  if (task.type === 'lesson') nav(`/app/lesson/${task.target_id}`);
  else if (task.type === 'placement') nav(`/app/path?lang=${task.lang}`);
  else if (task.type === 'review') nav(`/app/practice/vocabulary?lang=${task.lang}&level=${task.level}`);
  else if (task.type === 'drill') nav(`/app/practice/${task.target_id}?lang=${task.lang}&level=${task.level}`);
  else if (task.type === 'level_up') nav(`/app/path?lang=${task.lang}`);
  else nav('/app/practice');
}

function avgAccuracy(mods) {
  const withData = mods.filter((m) => m.count > 0);
  if (!withData.length) return '—';
  return Math.round(withData.reduce((a, m) => a + m.accuracy, 0) / withData.length);
}
