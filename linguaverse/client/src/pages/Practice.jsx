import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Layers, Puzzle, Headphones, Mic, ArrowRight, Flame } from 'lucide-react';
import { useAuth } from '../store/AuthContext.jsx';

const CARDS = [
  {
    to: '/app/practice/vocabulary',
    icon: Layers,
    name: '单词记忆',
    en: 'VOCABULARY',
    desc: '间隔重复智能排期，到期单词优先复习，对抗遗忘曲线',
    tone: 'text-accent',
    bg: 'bg-accent-soft',
    stat: 'SRS 科学复习',
  },
  {
    to: '/app/practice/grammar',
    icon: Puzzle,
    name: '语法练习',
    en: 'GRAMMAR',
    desc: '按级别随机抽题，即时判定 + 中文语法精讲',
    tone: 'text-gold',
    bg: 'bg-gold-soft',
    stat: '即学即练',
  },
  {
    to: '/app/practice/listening',
    icon: Headphones,
    name: '听力训练',
    en: 'LISTENING',
    desc: '语音朗读情景对话，先听后答，播放两次可看原文',
    tone: 'text-tea',
    bg: 'bg-tea-soft',
    stat: '情景磨耳朵',
  },
  {
    to: '/app/practice/speaking',
    icon: Mic,
    name: '口语跟读',
    en: 'SPEAKING',
    desc: '听示范、开口跟读，语音识别实时打相似度分',
    tone: 'text-accent-deep',
    bg: 'bg-accent-soft',
    stat: 'AI 发音评测',
  },
];

export default function Practice() {
  const { user } = useAuth();
  const nav = useNavigate();

  return (
    <div className="p-5 lg:p-8 max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display font-black text-3xl lg:text-4xl">练习模块</h1>
        <p className="text-ink-soft mt-2">四大互动模块自由加练 —— 想练什么，点什么</p>
      </motion.div>

      <div className="mt-8 grid sm:grid-cols-2 gap-5">
        {CARDS.map((c, i) => (
          <motion.div
            key={c.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07, duration: 0.5 }}
          >
            <Link
              to={c.to}
              className="group flex gap-5 rounded-3xl border border-line bg-card p-6 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/5 transition-all h-full"
            >
              <span className={`grid place-items-center w-14 h-14 rounded-2xl ${c.bg} ${c.tone} shrink-0 transition-transform group-hover:scale-110`}>
                <c.icon size={26} strokeWidth={1.8} />
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display font-bold text-xl">{c.name}</h3>
                  <ArrowRight size={18} className="text-ink-faint transition-all group-hover:text-accent group-hover:translate-x-1" />
                </div>
                <p className="text-[11px] tracking-[0.25em] text-ink-faint mt-0.5">{c.en}</p>
                <p className="text-sm text-ink-soft mt-3 leading-relaxed">{c.desc}</p>
                <span className="inline-flex items-center gap-1.5 mt-4 text-xs font-semibold text-accent bg-accent-soft rounded-full px-3 py-1">
                  <Flame size={12} /> {c.stat}
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-10 rounded-3xl bg-ink text-paper p-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-display font-bold text-xl">想要更系统的学习？</p>
          <p className="text-white/70 text-sm mt-1.5">分级课程按「学—练—评」闭环设计，完成课节还能解锁成就</p>
        </div>
        <button onClick={() => nav('/app/courses')} className="rounded-xl bg-paper text-ink px-6 py-3 text-sm font-semibold hover:bg-white transition-colors">
          去看分级课程
        </button>
      </motion.div>
    </div>
  );
}
