import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Layers, Puzzle, Headphones, Mic, ArrowRight, Flame, Trophy, Target, Sparkles, Globe,
} from 'lucide-react';
import { Logo, SectionLabel } from '../components/ui.jsx';
import { LEVELS, LEVEL_DESC, LANGS } from '../lib/constants.js';
import { useAuth } from '../store/AuthContext.jsx';

const fadeUp = {
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
};

const MODULE_CARDS = [
  { icon: Layers, name: '单词记忆', en: 'Vocabulary', desc: '间隔重复算法科学排期，翻卡练习对抗遗忘曲线', tone: 'text-accent' },
  { icon: Puzzle, name: '语法练习', en: 'Grammar', desc: '即学即练，每题附中文精讲，错题即学即懂', tone: 'text-gold' },
  { icon: Headphones, name: '听力训练', en: 'Listening', desc: '情景对话语音朗读，先听后测磨出真语感', tone: 'text-tea' },
  { icon: Mic, name: '口语跟读', en: 'Speaking', desc: '示范朗读 + 语音识别评测，相似度打分开口练', tone: 'text-accent-deep' },
];

const PHRASES = ['Hello', 'こんにちは', '안녕하세요', 'Thank you', 'ありがとう', '감사합니다', 'Good morning', 'おはようございます', '좋은 아침이에요', 'Nice to meet you', 'はじめまして', '처음 뵙겠습니다'];

export default function Landing() {
  const { user } = useAuth();
  const startHref = user ? '/app' : '/auth?mode=register';

  return (
    <div className="min-h-screen bg-paper">
      {/* ============ NAV ============ */}
      <header className="fixed top-0 inset-x-0 z-50">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 h-16 flex items-center justify-between text-paper">
          <Link to="/"><Logo /></Link>
          <nav className="hidden md:flex items-center gap-8 text-sm text-white/80 hover:text-white">
            <a href="#courses" className="hover:text-white transition-colors">分级课程</a>
            <a href="#modules" className="hover:text-white transition-colors">学习模块</a>
            <a href="#community" className="hover:text-white transition-colors">学习社区</a>
          </nav>
          <div className="flex items-center gap-3">
            {user ? (
              <Link to="/app" className="rounded-full bg-paper text-ink px-5 py-2 text-sm font-semibold hover:bg-white transition-colors">进入学习</Link>
            ) : (
              <>
                <Link to="/auth" className="hidden sm:block text-sm text-white/85 hover:text-white transition-colors">登录</Link>
                <Link to="/auth?mode=register" className="rounded-full bg-paper text-ink px-5 py-2 text-sm font-semibold hover:bg-white transition-colors">免费开始</Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* ============ HERO ============ */}
      <section className="relative min-h-[100svh] flex items-end overflow-hidden bg-[#17130d] grain">
        {/* 暖色光晕 */}
        <motion.div
          className="absolute -top-40 -right-40 w-[46rem] h-[46rem] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(201,64,26,0.22) 0%, rgba(201,64,26,0) 65%)' }}
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-0 left-[-10rem] w-[36rem] h-[36rem] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(185,138,36,0.13) 0%, rgba(185,138,36,0) 60%)' }}
        />
        {/* 巨型文字水印 */}
        <div className="absolute inset-0 overflow-hidden select-none pointer-events-none" aria-hidden="true">
          <motion.span
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 1.4 }}
            className="absolute right-[6%] top-[12%] font-display font-black text-[19rem] leading-none text-white/[0.045]"
          >あ</motion.span>
          <motion.span
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 1.4 }}
            className="absolute right-[24%] bottom-[6%] font-display font-black text-[15rem] leading-none text-white/[0.04]"
          >한</motion.span>
          <motion.span
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: 1.4 }}
            className="absolute left-[34%] top-[8%] font-display font-black text-[11rem] leading-none text-white/[0.035]"
          >Aa</motion.span>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/60 to-transparent" />

        {/* 漂浮语 bubble */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.8 }} className="absolute right-[12%] top-[22%] hidden lg:block">
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} className="rounded-2xl rounded-tl-sm bg-white/95 backdrop-blur px-4 py-2.5 shadow-xl">
            <p className="font-display font-bold">はじめまして</p>
            <p className="text-xs text-ink-faint">初次见面 · 日语</p>
          </motion.div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.25, duration: 0.8 }} className="absolute right-[24%] top-[52%] hidden lg:block">
          <motion.div animate={{ y: [0, 12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }} className="rounded-2xl rounded-tl-sm bg-white/95 backdrop-blur px-4 py-2.5 shadow-xl">
            <p className="font-display font-bold">안녕하세요</p>
            <p className="text-xs text-ink-faint">你好 · 韩语</p>
          </motion.div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.45, duration: 0.8 }} className="absolute right-[8%] top-[64%] hidden xl:block">
          <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }} className="rounded-2xl rounded-tl-sm bg-white/95 backdrop-blur px-4 py-2.5 shadow-xl">
            <p className="font-display font-bold">Sounds great!</p>
            <p className="text-xs text-ink-faint">听起来不错 · 英语</p>
          </motion.div>
        </motion.div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8 pb-24 pt-40 w-full">
          <div className="max-w-2xl text-paper">
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }} className="flex items-center gap-3 text-sm tracking-[0.25em] text-white/70">
              ENGLISH · 日本語 · 한국어 <span className="h-px w-10 bg-white/40" /> CEFR A1–C1
            </motion.p>
            <motion.h1 initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.8 }} className="font-display font-black text-5xl md:text-7xl leading-[1.12] mt-6">
              把语言，<br />学进生活里
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.8 }} className="mt-6 text-lg text-white/80 leading-relaxed max-w-xl">
              语界是沉浸式多语种学习平台：分级课程、单词 / 语法 / 口语 / 听力四大互动模块、个性化学习路径，以及陪你坚持到底的社区与成就系统。
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, duration: 0.8 }} className="mt-9 flex flex-wrap items-center gap-4">
              <Link to={startHref} className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-semibold text-white hover:bg-accent-deep transition-colors">
                免费开始学习
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <a href="#courses" className="rounded-full border border-white/40 px-7 py-3.5 font-semibold text-white hover:bg-white/10 transition-colors">
                了解课程体系
              </a>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 1 }} className="mt-10 flex items-center gap-6 text-sm text-white/60">
              <span className="flex items-center gap-2"><Globe size={16} /> 3 门主流语言</span>
              <span className="flex items-center gap-2"><Layers size={16} /> 60+ 分级课节</span>
              <span className="flex items-center gap-2"><Target size={16} /> 每日个性化推荐</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============ 语言滚动带 ============ */}
      <div className="border-y border-line bg-cream/60 overflow-hidden py-4">
        <div className="marquee-track flex gap-10 whitespace-nowrap w-max">
          {[...PHRASES, ...PHRASES].map((p, i) => (
            <span key={i} className="font-display text-lg text-ink-soft flex items-center gap-10">
              {p}<span className="text-accent/60">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* ============ 分级课程 ============ */}
      <section id="courses" className="mx-auto max-w-7xl px-5 lg:px-8 py-24 lg:py-32 grid lg:grid-cols-12 gap-14 items-center">
        <div className="lg:col-span-5">
          <motion.div {...fadeUp}><SectionLabel>分级课程体系</SectionLabel></motion.div>
          <motion.h2 {...fadeUp} className="font-display font-black text-4xl lg:text-5xl leading-tight mt-5">
            从 A1 到 C1，<br />每一步都有路标
          </motion.h2>
          <motion.p {...fadeUp} className="mt-5 text-ink-soft leading-relaxed">
            每门语言按 CEFR 欧标分为五个级别，每级包含词汇、语法、听力、口语四类课节。完成定级测试即自动进入适合你的级别，通关一级，解锁下一级。
          </motion.p>
          <motion.div {...fadeUp} className="mt-8 flex flex-wrap gap-3">
            {LANGS.map((l) => (
              <Link key={l.code} to={startHref} className="group flex items-baseline gap-2 rounded-2xl border border-line bg-card px-5 py-3 hover:border-accent/50 transition-colors">
                <span className="font-display font-bold text-lg">{l.name}</span>
                <span className="text-sm text-ink-faint group-hover:text-accent transition-colors">{l.native}</span>
              </Link>
            ))}
          </motion.div>
        </div>
        <div className="lg:col-span-7">
          <div className="grid gap-3">
            {LEVELS.map((lv, i) => (
              <motion.div
                key={lv}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.07 }}
                className="group flex items-center gap-5 rounded-2xl border border-line bg-card px-6 py-4 hover:border-accent/40 hover:bg-accent-soft/30 transition-all"
              >
                <span className={`font-display font-black text-2xl w-14 ${i === 0 ? 'text-accent' : 'text-ink-faint group-hover:text-accent transition-colors'}`}>{lv}</span>
                <span className="h-8 w-px bg-line" />
                <div className="flex-1">
                  <p className="font-semibold">{LEVEL_DESC[lv].split(' · ')[1]}</p>
                  <p className="text-sm text-ink-faint">{LEVEL_DESC[lv].split(' · ')[0]} · 词汇 语法 听力 口语 四课节</p>
                </div>
                <span className="text-ink-faint group-hover:text-accent group-hover:translate-x-1 transition-all"><ArrowRight size={18} /></span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 四大互动模块 ============ */}
      <section id="modules" className="border-y border-line bg-card">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 py-24 lg:py-32">
          <div className="max-w-2xl">
            <motion.div {...fadeUp}><SectionLabel>互动式学习模块</SectionLabel></motion.div>
            <motion.h2 {...fadeUp} className="font-display font-black text-4xl lg:text-5xl leading-tight mt-5">
              听说读写，都在指尖发生
            </motion.h2>
          </div>
          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-line rounded-3xl overflow-hidden border border-line">
            {MODULE_CARDS.map((m, i) => (
              <motion.div
                key={m.name}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.08 }}
                className="bg-card p-7 hover:bg-cream/50 transition-colors group"
              >
                <m.icon size={30} className={`${m.tone} transition-transform group-hover:scale-110`} strokeWidth={1.8} />
                <p className="mt-5 font-display font-bold text-xl">{m.name}</p>
                <p className="text-xs tracking-widest text-ink-faint uppercase mt-1">{m.en}</p>
                <p className="mt-4 text-sm text-ink-soft leading-relaxed">{m.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* 单词卡演示 */}
          <motion.div {...fadeUp} className="mt-16 grid lg:grid-cols-2 gap-10 items-center">
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -top-4 -left-4 w-full h-full rounded-3xl bg-accent-soft border border-accent/15" />
              <div className="flip-scene relative">
                <div className="flip-card">
                  <div className="flip-face rounded-3xl border border-line bg-card shadow-lg p-10 text-center min-h-56 grid place-items-center">
                    <div>
                      <p className="text-xs tracking-[0.3em] text-ink-faint">VOCABULARY</p>
                      <p className="font-display font-black text-5xl mt-4">絆</p>
                      <p className="text-ink-faint mt-3">きずな · 名词</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-5 right-6 rounded-full bg-ink text-paper text-xs px-4 py-2 flex items-center gap-2 shadow-lg">
                <Sparkles size={13} /> 翻卡 · 自评 · 间隔复习
              </div>
            </div>
            <div className="space-y-6">
              {[
                { t: '先学后练', d: '每节课都是「学—练—评」闭环：翻卡记词、语法即练、听力先听后答、口语跟读打分。' },
                { t: 'AI 语音加持', d: '文字转语音示范朗读，语音识别为你的跟读打相似度分，无需外教也能纠正开口。' },
                { t: '即时反馈', d: '每道题立刻给出对错与中文精讲，错题当场消化，不留疑问过夜。' },
              ].map((x, i) => (
                <motion.div key={x.t} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.08 }} className="flex gap-4">
                  <span className="grid place-items-center w-10 h-10 rounded-full bg-cream border border-line font-display font-bold text-accent shrink-0">{['学', '练', '评'][i]}</span>
                  <div>
                    <p className="font-semibold">{x.t}</p>
                    <p className="text-sm text-ink-soft mt-1 leading-relaxed">{x.d}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============ 进度追踪 + 个性化路径 ============ */}
      <section className="mx-auto max-w-7xl px-5 lg:px-8 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <motion.div {...fadeUp} className="relative rounded-3xl overflow-hidden border border-line bg-[#17130d] p-8 h-[420px] flex flex-col justify-between grain">
            <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full" style={{ background: 'radial-gradient(circle, rgba(201,64,26,0.25) 0%, rgba(201,64,26,0) 65%)' }} />
            <div className="absolute bottom-0 left-[-6rem] w-64 h-64 rounded-full" style={{ background: 'radial-gradient(circle, rgba(185,138,36,0.15) 0%, rgba(185,138,36,0) 60%)' }} />
            <span className="absolute right-6 bottom-4 font-display font-black text-[11rem] leading-none text-white/[0.05] select-none pointer-events-none" aria-hidden="true">周</span>

            <div className="relative z-10 flex items-center justify-between text-paper">
              <div>
                <p className="text-xs tracking-[0.25em] text-white/60">本周学习概览</p>
                <p className="font-display font-black text-4xl mt-2">4.5 <span className="text-lg font-bold text-white/70">小时</span></p>
              </div>
              <div className="rounded-2xl bg-white/10 backdrop-blur px-4 py-3 flex items-center gap-3">
                <Flame size={22} className="text-accent" />
                <div>
                  <p className="font-display font-black text-2xl leading-none">12</p>
                  <p className="text-[11px] text-white/60">天连胜</p>
                </div>
              </div>
            </div>

            <div className="relative z-10 flex items-end gap-2.5 h-40">
              {[35, 60, 45, 80, 65, 95, 50].map((h, i) => (
                <div key={i} className="flex-1 flex flex-col justify-end h-full">
                  <motion.div
                    initial={{ height: 0 }} whileInView={{ height: `${h}%` }} viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className={`rounded-t-lg ${i === 5 ? 'bg-accent' : 'bg-white/20'}`}
                  />
                  <p className="text-center text-[11px] text-white/50 mt-2">{['一', '二', '三', '四', '五', '六', '日'][i]}</p>
                </div>
              ))}
            </div>

            <div className="relative z-10 grid grid-cols-4 gap-3 text-paper">
              {[
                { t: '单词', v: '86%', d: '正确率' },
                { t: '语法', v: '92%', d: '正确率' },
                { t: '听力', v: '78%', d: '正确率' },
                { t: '口语', v: '83%', d: '相似度' },
              ].map((s) => (
                <div key={s.t} className="rounded-2xl bg-white/[0.07] backdrop-blur px-3 py-3">
                  <p className="text-[11px] text-white/55">{s.t} · {s.d}</p>
                  <p className="font-display font-bold text-xl mt-1">{s.v}</p>
                </div>
              ))}
            </div>
          </motion.div>
          <div>
            <motion.div {...fadeUp}><SectionLabel>进度追踪 · 个性化路径</SectionLabel></motion.div>
            <motion.h2 {...fadeUp} className="font-display font-black text-4xl lg:text-5xl leading-tight mt-5">
              更懂你的<br />学习路径
            </motion.h2>
            <motion.p {...fadeUp} className="mt-5 text-ink-soft leading-relaxed">
              定级测试确定起点；平台根据你在四个模块的表现动态计算薄弱项，每天生成「下一课 + 薄弱加练 + 到期复习」的专属任务清单。连胜火焰与经验值，让坚持看得见。
            </motion.p>
            <motion.div {...fadeUp} className="mt-8 grid grid-cols-2 gap-4">
              {[
                { icon: Flame, t: '连胜机制', d: '每日打卡累积连胜，越学越不想断' },
                { icon: Target, t: '薄弱加练', d: '正确率低的模块会被重点推荐' },
                { icon: Layers, t: '间隔复习', d: '单词按记忆曲线到期提醒' },
                { icon: Trophy, t: '成就徽章', d: '12 枚徽章记录每个里程碑' },
              ].map((x) => (
                <div key={x.t} className="rounded-2xl border border-line bg-card p-4">
                  <x.icon size={20} className="text-accent" />
                  <p className="font-semibold text-sm mt-2">{x.t}</p>
                  <p className="text-xs text-ink-faint mt-1">{x.d}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============ 社区 ============ */}
      <section id="community" className="border-y border-line bg-card">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 py-24 lg:py-32 grid lg:grid-cols-2 gap-14 items-center">
          <div className="order-2 lg:order-1">
            <motion.div {...fadeUp}><SectionLabel>社区 · 成就激励</SectionLabel></motion.div>
            <motion.h2 {...fadeUp} className="font-display font-black text-4xl lg:text-5xl leading-tight mt-5">
              一个人学得快，<br />一群人走得远
            </motion.h2>
            <motion.p {...fadeUp} className="mt-5 text-ink-soft leading-relaxed">
              在社区用任意语言打卡、提问、组队互监；点赞与评论让每条动态都有回应。经验排行榜上，和全站学习者同场切磋。
            </motion.p>
            <motion.div {...fadeUp} className="mt-8 space-y-3">
              {[
                { name: '小雨学日语', text: 'Day 47 打卡！「ことになっている」原来是这样用……', likes: 12 },
                { name: '韩语冲鸭', text: '听力模块第一次满分！TOPIK 4 我来了', likes: 19 },
              ].map((p, i) => (
                <div key={i} className="flex items-start gap-3 rounded-2xl border border-line p-4 bg-paper">
                  <span className="grid place-items-center w-9 h-9 rounded-full bg-accent/10 text-accent font-semibold shrink-0">{p.name[0]}</span>
                  <div className="flex-1">
                    <p className="text-sm font-semibold">{p.name} <span className="text-ink-faint font-normal">· 2 小时前</span></p>
                    <p className="text-sm text-ink-soft mt-1">{p.text}</p>
                  </div>
                  <span className="text-xs text-ink-faint flex items-center gap-1"><Flame size={13} className="text-accent" />{p.likes}</span>
                </div>
              ))}
            </motion.div>
          </div>
          <motion.div {...fadeUp} className="relative rounded-3xl overflow-hidden border border-line bg-card p-8 h-[420px] order-1 lg:order-2">
            <div className="flex items-center justify-between">
              <p className="font-display font-bold text-xl flex items-center gap-2"><Trophy size={18} className="text-gold" /> 本周经验排行榜</p>
              <span className="text-xs text-ink-faint">第 34 周</span>
            </div>
            <div className="mt-6 space-y-3">
              {[
                { r: 1, n: '多语少女', xp: 2860, lang: 'JA · B2', me: false },
                { r: 2, n: 'Kevin_韩语中', xp: 2540, lang: 'KO · B1', me: false },
                { r: 3, n: '小雨学日语', xp: 2310, lang: 'JA · A2', me: true },
                { r: 4, n: '早起背单词', xp: 1980, lang: 'EN · B1', me: false },
                { r: 5, n: 'TOPIK冲鸭', xp: 1720, lang: 'KO · A2', me: false },
              ].map((u, i) => (
                <motion.div
                  key={u.n}
                  initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className={`flex items-center gap-4 rounded-2xl border px-5 py-3.5 ${u.me ? 'border-accent/50 bg-accent-soft' : 'border-line bg-paper'}`}
                >
                  <span className={`font-display font-black text-lg w-8 ${u.r === 1 ? 'text-gold' : u.r <= 3 ? 'text-accent' : 'text-ink-faint'}`}>{u.r}</span>
                  <span className={`grid place-items-center w-9 h-9 rounded-full font-semibold text-sm shrink-0 ${u.me ? 'bg-accent text-white' : 'bg-cream text-ink-soft'}`}>{u.n[0]}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm truncate">{u.n}{u.me && <span className="ml-2 text-xs text-accent font-bold">你</span>}</p>
                    <p className="text-xs text-ink-faint">{u.lang}</p>
                  </div>
                  <p className="font-display font-bold text-sm">{u.xp.toLocaleString()} <span className="text-[11px] text-ink-faint font-sans">XP</span></p>
                </motion.div>
              ))}
            </div>
            <div className="absolute bottom-6 right-8 flex items-center gap-2 rounded-full bg-ink text-paper text-xs px-4 py-2 shadow-lg">
              <Flame size={13} className="text-accent" /> 距上一名还差 230 XP
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-4xl px-5 py-28 text-center">
          <motion.p {...fadeUp} className="text-sm tracking-[0.3em] text-ink-faint uppercase">Free to start</motion.p>
          <motion.h2 {...fadeUp} className="font-display font-black text-4xl lg:text-6xl leading-tight mt-5">
            今天，从一句<br />「こんにちは」开始
          </motion.h2>
          <motion.div {...fadeUp} className="mt-10">
            <Link to={startHref} className="group inline-flex items-center gap-2 rounded-full bg-accent px-9 py-4 font-semibold text-white hover:bg-accent-deep transition-colors text-lg">
              免费创建账号
              <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <p className="mt-4 text-sm text-ink-faint">注册即送「初来乍到」徽章 · 无需信用卡</p>
          </motion.div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="border-t border-line">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-5">
          <Logo />
          <p className="text-sm text-ink-faint">英语 · 日语 · 韩语 | 分级课程 · 互动模块 · 个性化路径 · 社区激励</p>
          <p className="text-sm text-ink-faint">© 2026 语界 LinguaVerse</p>
        </div>
      </footer>
    </div>
  );
}
