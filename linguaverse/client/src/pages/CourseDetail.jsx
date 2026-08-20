import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, CheckCircle2, PlayCircle, ArrowLeft, Layers, Puzzle, Headphones, Mic } from 'lucide-react';
import { api } from '../lib/api.js';
import { LANG_NAMES } from '../lib/constants.js';

const MODULE_META = {
  vocabulary: { icon: Layers, label: '词汇', tone: 'bg-accent-soft text-accent' },
  grammar: { icon: Puzzle, label: '语法', tone: 'bg-gold-soft text-gold' },
  listening: { icon: Headphones, label: '听力', tone: 'bg-tea-soft text-tea' },
  speaking: { icon: Mic, label: '口语', tone: 'bg-accent-soft text-accent-deep' },
};

export default function CourseDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const [data, setData] = useState(null);

  useEffect(() => {
    api(`/courses/${id}`, { token: localStorage.getItem('lv_token') })
      .then(setData)
      .catch(() => nav('/app/courses'));
  }, [id]);

  if (!data) {
    return <div className="p-8"><div className="animate-pulse space-y-4 max-w-3xl"><div className="h-24 rounded-3xl bg-cream" /><div className="h-64 rounded-3xl bg-cream" /></div></div>;
  }

  const { course, lessons, wordCount } = data;
  const completed = lessons.filter((l) => l.status === 'completed').length;
  const percent = lessons.length ? Math.round((completed / lessons.length) * 100) : 0;
  const nextLesson = lessons.find((l) => l.status === 'available');

  return (
    <div className="p-5 lg:p-8 max-w-3xl mx-auto">
      <Link to="/app/courses" className="inline-flex items-center gap-1.5 text-sm text-ink-faint hover:text-accent transition-colors">
        <ArrowLeft size={15} /> 返回课程列表
      </Link>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mt-5 rounded-3xl border border-line bg-card p-7">
        <div className="flex items-center gap-2 text-sm text-ink-faint">
          <span className="font-display font-black text-accent text-lg">{course.level}</span>
          <span className="h-3 w-px bg-line" />
          <span>{LANG_NAMES[course.lang]}</span>
        </div>
        <h1 className="font-display font-black text-3xl mt-2">{course.title}</h1>
        <p className="text-ink-soft mt-2">{course.description}</p>
        <div className="mt-5 flex items-center gap-4 text-sm text-ink-faint">
          <span>{lessons.length} 个课节</span>
          <span>{wordCount} 个核心词汇</span>
          <span className="flex items-center gap-1.5">
            <div className="h-1.5 w-28 rounded-full bg-cream overflow-hidden">
              <motion.div className="h-full bg-accent rounded-full" initial={{ width: 0 }} animate={{ width: `${percent}%` }} transition={{ duration: 0.8 }} />
            </div>
            {percent}%
          </span>
        </div>
        {nextLesson && (
          <button
            onClick={() => nav(`/app/lesson/${nextLesson.id}`)}
            className="mt-6 w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-accent text-white px-7 py-3.5 font-semibold hover:bg-accent-deep transition-colors"
          >
            <PlayCircle size={18} /> {completed > 0 ? '继续学习' : '开始第一课'}
          </button>
        )}
      </motion.div>

      <div className="mt-6 space-y-3">
        {lessons.map((l, i) => {
          const meta = MODULE_META[l.type];
          const locked = l.status === 'locked';
          const done = l.status === 'completed';
          return (
            <motion.button
              key={l.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              disabled={locked}
              onClick={() => nav(`/app/lesson/${l.id}`)}
              className={`w-full flex items-center gap-4 rounded-2xl border px-5 py-4 transition-all text-left
                ${locked ? 'border-line bg-paper opacity-55 cursor-not-allowed' : 'border-line bg-card hover:border-accent/50 hover:shadow-md hover:shadow-accent/5'}`}
            >
              <span className={`grid place-items-center w-12 h-12 rounded-2xl shrink-0 ${done ? 'bg-tea-soft text-tea' : meta.tone}`}>
                {done ? <CheckCircle2 size={22} /> : <meta.icon size={22} />}
              </span>
              <div className="flex-1 min-w-0">
                <p className="font-semibold truncate">{l.title}</p>
                <p className="text-xs text-ink-faint mt-0.5">{meta.label}模块 · 奖励 {l.xp_reward} XP{done && l.best_score ? ` · 最佳成绩 ${l.best_score}%` : ''}</p>
              </div>
              {locked ? <Lock size={17} className="text-ink-faint shrink-0" /> : <PlayCircle size={20} className="text-accent shrink-0" />}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
