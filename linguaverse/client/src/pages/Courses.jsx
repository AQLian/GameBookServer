import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, PlayCircle } from 'lucide-react';
import { api } from '../lib/api.js';
import { LANGS, LANG_NAMES } from '../lib/constants.js';
import { useAuth } from '../store/AuthContext.jsx';
import { Bar, LevelPill } from '../components/ui.jsx';

export default function Courses() {
  const { user } = useAuth();
  const nav = useNavigate();
  const [lang, setLang] = useState(user?.target_lang || 'en');
  const [courses, setCourses] = useState(null);

  useEffect(() => {
    setCourses(null);
    api(`/courses?lang=${lang}`, { token: localStorage.getItem('lv_token') })
      .then(setCourses)
      .catch(() => setCourses([]));
  }, [lang]);

  const l = LANGS.find((x) => x.code === lang);

  return (
    <div className="p-5 lg:p-8 max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display font-black text-3xl lg:text-4xl">分级课程</h1>
        <p className="text-ink-soft mt-2">{l.name} · {l.native} —— CEFR 欧标五级体系，每级四个课节，通关解锁下一级</p>
      </motion.div>

      {/* 语言切换 */}
      <div className="mt-6 flex flex-wrap gap-2.5">
        {LANGS.map((x) => (
          <button
            key={x.code}
            onClick={() => setLang(x.code)}
            className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-all ${lang === x.code ? 'border-accent bg-accent text-white' : 'border-line bg-card text-ink-soft hover:border-accent/40'}`}
          >
            {x.name} <span className="opacity-60 text-xs ml-1">{x.native}</span>
          </button>
        ))}
      </div>

      {/* 课程网格 */}
      {!courses ? (
        <div className="mt-8 grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {[...Array(5)].map((_, i) => <div key={i} className="h-52 rounded-3xl bg-cream animate-pulse" />)}
        </div>
      ) : (
        <div className="mt-8 grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {courses.map((c, i) => {
            const done = c.completed === c.lesson_count;
            return (
              <motion.button
                key={c.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.45 }}
                onClick={() => nav(`/app/courses/${c.id}`)}
                className="group text-left rounded-3xl border border-line bg-card p-6 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5 transition-all flex flex-col"
              >
                <div className="flex items-start justify-between">
                  <LevelPill level={c.level} active={c.percent > 0 && !done} />
                  {done && <span className="flex items-center gap-1 text-xs text-tea font-semibold"><CheckCircle2 size={14} /> 已通关</span>}
                  {!done && c.percent > 0 && <span className="text-xs text-ink-faint">{c.percent}%</span>}
                </div>
                <h3 className="font-display font-bold text-xl mt-4 group-hover:text-accent transition-colors">{c.title}</h3>
                <p className="text-sm text-ink-faint mt-1.5 leading-relaxed flex-1">{c.description}</p>
                <div className="mt-5">
                  <Bar value={c.percent} color={done ? '#2e7d5b' : '#c9401a'} />
                  <div className="mt-2.5 flex items-center justify-between text-xs text-ink-faint">
                    <span>{c.completed}/{c.lesson_count} 课节</span>
                    <span className="flex items-center gap-1 text-accent font-semibold">
                      {c.percent > 0 ? '继续学习' : '开始学习'} <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      )}

      {/* 快捷入口 */}
      <div className="mt-10 rounded-3xl border border-dashed border-line p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-semibold">不确定从哪一级开始？</p>
          <p className="text-sm text-ink-soft mt-1">做个 3 分钟定级测试，自动进入最适合你的级别</p>
        </div>
        <Link to={`/app/path?lang=${lang}`} className="inline-flex items-center gap-2 rounded-xl bg-ink text-paper px-5 py-3 text-sm font-semibold hover:bg-accent-deep transition-colors">
          <PlayCircle size={16} /> 前往定级测试
        </Link>
      </div>
    </div>
  );
}
