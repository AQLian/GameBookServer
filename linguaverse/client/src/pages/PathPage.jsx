import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, ArrowRight, Check, X, Lightbulb, RefreshCw, Flame, Zap, Layers, BookOpenCheck, ArrowUpRight } from 'lucide-react';
import { api } from '../lib/api.js';
import { LANGS, LANG_NAMES, LEVELS } from '../lib/constants.js';
import { useAuth } from '../store/AuthContext.jsx';
import { LevelPill } from '../components/ui.jsx';

const token = () => localStorage.getItem('lv_token');

export default function PathPage() {
  const [params] = useSearchParams();
  const { user, celebrateBadges } = useAuth();
  const nav = useNavigate();
  const [path, setPath] = useState(null);
  const [placement, setPlacement] = useState(null); // { lang, items } 定级测试进行中
  const [placementResult, setPlacementResult] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    api('/recommend/path', { token: token() }).then(setPath).catch(() => {});
  }, [reloadKey]);

  // 从 URL 进入指定语言的定级测试
  useEffect(() => {
    const lang = params.get('lang');
    if (lang && ['en', 'ja', 'ko'].includes(lang)) startPlacement(lang);
  }, []);

  async function startPlacement(lang) {
    const d = await api(`/recommend/placement-quiz?lang=${lang}`, { token: token() });
    setPlacementResult(null);
    setPlacement({ lang, items: d.items, answers: {} });
  }

  async function submitPlacement() {
    const answers = Object.entries(placement.answers).map(([id, choice]) => ({ id: Number(id), choice }));
    const d = await api('/recommend/placement', { method: 'POST', body: { lang: placement.lang, answers }, token: token() });
    setPlacementResult(d);
    setPath(null);
    setReloadKey((k) => k + 1);
  }

  return (
    <div className="p-5 lg:p-8 max-w-5xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display font-black text-3xl lg:text-4xl">我的学习路径</h1>
        <p className="text-ink-soft mt-2">定级 → 每日任务 → 通关升级，路径会随你的表现动态调整</p>
      </motion.div>

      {/* 定级测试入口 */}
      <div className="grid sm:grid-cols-3 gap-4">
        {LANGS.map((l) => (
          <motion.button
            key={l.code}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => startPlacement(l.code)}
            className="rounded-3xl border border-line bg-card p-5 text-left hover:border-accent/50 transition-colors group"
          >
            <div className="flex items-center justify-between">
              <p className="font-display font-bold text-lg">{l.name}</p>
              <span className="text-[11px] text-ink-faint">{l.native}</span>
            </div>
            <p className="text-xs text-ink-faint mt-2">5 道题 · 约 3 分钟 · 可随时重测</p>
            <p className="mt-3 text-sm font-semibold text-accent flex items-center gap-1">
              <Target size={14} /> 测试 / 重测定级
              <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
            </p>
          </motion.button>
        ))}
      </div>

      {/* 每日任务 */}
      {path && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-3xl border border-line bg-card p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-xl">今日推荐任务</h2>
            <span className="text-xs text-ink-faint">
              今日 {path.today_xp}/{path.daily_goal} XP
            </span>
          </div>
          <div className="mt-5 space-y-3">
            {path.tasks.map((t, i) => <TaskCard key={i} task={t} nav={nav} />)}
            {!path.tasks.length && <p className="text-sm text-ink-faint text-center py-8">今日任务全部完成！自由练习加练可获得更多 XP</p>}
          </div>
        </motion.div>
      )}

      {/* 级别地图 */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="rounded-3xl border border-line bg-card p-6">
        <h2 className="font-display font-bold text-xl">升级路线 · {user?.username}</h2>
        <p className="text-xs text-ink-faint mt-1">完成定级后，系统会将你放入对应级别的课程路径</p>
        <div className="mt-6 space-y-0">
          {LEVELS.map((lv, i) => (
            <div key={lv} className="flex items-stretch">
              <div className="flex flex-col items-center">
                <span className="grid place-items-center w-9 h-9 rounded-full border-2 border-accent/60 bg-accent-soft font-display font-bold text-accent text-sm z-10">{lv}</span>
                {i < LEVELS.length - 1 && <span className="w-0.5 flex-1 bg-line my-1" />}
              </div>
              <div className="flex-1 ml-4 pb-8">
                <p className="font-semibold text-sm">{['入门 · 生存表达', '基础 · 日常场景', '进阶 · 观点表达', '高阶 · 深度论述', '精通 · 母语质感'][i]}</p>
                <p className="text-xs text-ink-faint mt-1">词汇 · 语法 · 听力 · 口语 四课节 | 定级测试正确率达标即可直接进入</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* 定级测试弹层 */}
      <AnimatePresence>
        {placement && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[65] bg-ink/50 backdrop-blur-sm grid place-items-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, y: 24 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.92, opacity: 0 }}
              className="w-full max-w-xl rounded-3xl bg-paper border border-line p-7 max-h-[90vh] overflow-y-auto"
            >
              {!placementResult ? (
                <>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs tracking-[0.25em] text-ink-faint uppercase">Placement Test</p>
                      <h3 className="font-display font-black text-2xl mt-1">{LANG_NAMES[placement.lang]}定级测试</h3>
                    </div>
                    <button onClick={() => setPlacement(null)} className="text-ink-faint hover:text-ink text-sm">跳过</button>
                  </div>
                  <div className="mt-6 space-y-6">
                    {placement.items.map((q, qi) => (
                      <div key={q.id} className="rounded-2xl border border-line bg-card p-5">
                        <p className="text-xs text-ink-faint">第 {qi + 1} 题 · 难度 {q.level}</p>
                        <p className="font-semibold mt-2 leading-relaxed">{q.question}</p>
                        <div className="mt-4 grid grid-cols-2 gap-2.5">
                          {JSON.parse(q.options).map((opt, oi) => {
                            const picked = placement.answers[q.id] === oi;
                            return (
                              <button
                                key={oi}
                                onClick={() => setPlacement((p) => ({ ...p, answers: { ...p.answers, [q.id]: oi } }))}
                                className={`rounded-xl border px-3.5 py-2.5 text-sm font-medium text-left transition-all ${picked ? 'border-accent bg-accent-soft text-accent-deep' : 'border-line hover:border-ink-faint'}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={submitPlacement}
                    disabled={Object.keys(placement.answers).length < placement.items.length}
                    className="mt-6 w-full rounded-xl bg-accent text-white font-semibold py-3.5 hover:bg-accent-deep transition-colors disabled:opacity-50"
                  >
                    {Object.keys(placement.answers).length < placement.items.length ? `还剩 ${placement.items.length - Object.keys(placement.answers).length} 题未作答` : '提交，查看定级结果'}
                  </button>
                </>
              ) : (
                <div className="text-center py-6">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 240, damping: 16 }} className="mx-auto grid place-items-center w-20 h-20 rounded-full bg-gold-soft text-gold">
                    <Target size={38} strokeWidth={1.7} />
                  </motion.div>
                  <p className="text-sm text-ink-soft mt-6">
                    答对 <b className="text-ink">{placementResult.correct}</b> / {placementResult.total} 题
                  </p>
                  <h3 className="font-display font-black text-4xl mt-3">
                    {LANG_NAMES[placement.lang]} <span className="text-accent">{placementResult.level}</span> 级
                  </h3>
                  <p className="text-ink-soft mt-3">已为你更新学习路径与每日任务</p>
                  <button onClick={() => { setPlacement(null); nav('/app/courses'); }} className="mt-8 w-full rounded-xl bg-accent text-white font-semibold py-3.5 hover:bg-accent-deep transition-colors">
                    前往 {placementResult.level} 级课程
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function TaskCard({ task, nav }) {
  const { icon, tone } = taskStyle(task);
  const Icon = icon;
  return (
    <motion.button
      whileHover={{ x: 3 }}
      onClick={() => {
        if (task.type === 'lesson') nav(`/app/lesson/${task.target_id}`);
        else if (task.type === 'placement') nav(`/app/path?lang=${task.lang}`);
        else if (task.type === 'review') nav(`/app/practice/vocabulary?lang=${task.lang}&level=${task.level}`);
        else if (task.type === 'drill') nav(`/app/practice/${task.target_id}?lang=${task.lang}&level=${task.level}`);
        else if (task.type === 'level_up') nav(`/app/path?lang=${task.lang}`);
      }}
      className="w-full flex items-center gap-4 rounded-2xl border border-line px-4 py-4 hover:border-accent/50 hover:bg-accent-soft/20 transition-colors text-left"
    >
      <span className={`grid place-items-center w-11 h-11 rounded-xl shrink-0 ${tone}`}><Icon size={19} /></span>
      <div className="flex-1 min-w-0">
        <p className="font-medium">{task.title}</p>
        <p className="text-xs text-ink-faint mt-0.5">{task.reason}</p>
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
    default: return { icon: Flame, tone: 'bg-cream text-ink-soft' };
  }
}
