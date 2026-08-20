import { useEffect, useState, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Volume2, Check, X, ArrowRight, RotateCcw, Mic, Play, Square, Lightbulb, Trophy, Keyboard,
} from 'lucide-react';
import { api } from '../../lib/api.js';
import { speak, listenOnce, recognitionSupported, similarity } from '../../lib/speech.js';
import { useAuth } from '../../store/AuthContext.jsx';

const token = () => localStorage.getItem('lv_token');

/** 顶部进度条 + 退出 */
export function StudyHeader({ progress, title, onExit }) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-semibold text-ink-soft truncate">{title}</p>
        <div className="flex items-center gap-3">
          <div className="w-40 h-2 rounded-full bg-cream overflow-hidden">
            <motion.div className="h-full rounded-full bg-accent" animate={{ width: `${progress}%` }} transition={{ duration: 0.5 }} />
          </div>
          <span className="text-xs text-ink-faint tabular-nums">{Math.round(progress)}%</span>
        </div>
      </div>
      {onExit && (
        <button onClick={onExit} className="mt-2 text-xs text-ink-faint hover:text-accent transition-colors">
          ← 退出练习
        </button>
      )}
    </div>
  );
}

/** 完成总结 */
export function StudySummary({ correct, total, xpGained, accuracy, onRetry, onExit, extra }) {
  const acc = total ? Math.round((correct / total) * 100) : 0;
  return (
    <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 20 }} className="text-center py-10">
      <motion.div
        initial={{ rotate: -10, scale: 0 }}
        animate={{ rotate: 0, scale: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 220, damping: 14 }}
        className="mx-auto grid place-items-center w-20 h-20 rounded-full bg-gold-soft text-gold"
      >
        <Trophy size={36} strokeWidth={1.7} />
      </motion.div>
      <h3 className="font-display font-black text-3xl mt-6">练习完成！</h3>
      <p className="text-ink-soft mt-2">
        共 <b className="text-ink">{total}</b> 题 · 答对 <b className="text-tea">{correct}</b> 题 · 正确率 <b className="text-accent">{acc}%</b>
      </p>
      {xpGained > 0 && (
        <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-ink text-paper text-sm font-bold px-5 py-2">
          +{xpGained} XP
        </motion.p>
      )}
      {extra}
      <div className="mt-8 flex items-center justify-center gap-3">
        <button onClick={onRetry} className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-6 py-3 text-sm font-semibold hover:border-accent/50 transition-colors">
          <RotateCcw size={16} /> 再来一轮
        </button>
        <button onClick={onExit} className="inline-flex items-center gap-2 rounded-xl bg-accent text-white px-6 py-3 text-sm font-semibold hover:bg-accent-deep transition-colors">
          完成，返回 <ArrowRight size={16} />
        </button>
      </div>
    </motion.div>
  );
}

/* ================= 单词记忆 ================= */
export function VocabRunner({ lang, level, initialItems, lessonId, title, onExit }) {
  const { reportSession } = useAuth();
  const [items, setItems] = useState(null);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [xp, setXp] = useState(0);
  const [done, setDone] = useState(false);
  const [result, setResult] = useState(null);
  const startAt = useRef(Date.now());
  const [seed, setSeed] = useState(0);

  useEffect(() => {
    if (initialItems) { setItems(initialItems); return; }
    api(`/study/vocab/queue?lang=${lang}&level=${level}`, { token: token() })
      .then((d) => setItems(d.queue.length ? d.queue : []))
      .catch(() => setItems([]));
  }, [lang, level, initialItems, seed]);

  if (!items) return <LoadingBlock />;
  if (items.length === 0) return <EmptyBlock text="该级别暂无单词，去别的级别看看吧" onExit={onExit} />;

  const word = items[idx];

  async function answer(good) {
    try {
      const d = await api('/study/vocab/review', { method: 'POST', body: { word_id: word.id, correct: good }, token: token() });
      setXp((x) => x + d.xp);
    } catch { setXp((x) => x + (good ? 3 : 1)); }
    if (good) setCorrect((c) => c + 1);
    if (idx + 1 >= items.length) {
      finish(correct + (good ? 1 : 0), items.length);
    } else {
      setFlipped(false);
      setTimeout(() => setIdx((i) => i + 1), 120);
    }
  }

  async function finish(c, t) {
    const acc = t ? Math.round((c / t) * 100) : 0;
    const duration = Math.round((Date.now() - startAt.current) / 1000);
    let gained = 0;
    try {
      const r = await reportSession({ lang, module: 'vocabulary', xp, accuracy: acc, items_count: t, correct_count: c, duration_sec: duration });
      gained = r?.xp_gained || 0;
    } catch { /* ignore */ }
    if (lessonId) {
      try { await api('/progress/lesson', { method: 'POST', body: { lesson_id: lessonId, score: acc }, token: token() }); } catch { /* ignore */ }
    }
    setResult({ correct: c, total: t, xp: gained, acc });
    setDone(true);
  }

  if (done) {
    return (
      <div>
        <StudySummary
          correct={result.correct} total={result.total} xpGained={result.xp} accuracy={result.acc}
          onExit={onExit}
          onRetry={() => { setDone(false); setIdx(0); setCorrect(0); setXp(0); setResult(null); startAt.current = Date.now(); setSeed((s) => s + 1); }}
        />
      </div>
    );
  }

  return (
    <div>
      <StudyHeader progress={((idx + (flipped ? 0.5 : 0)) / items.length) * 100} title={title} onExit={onExit} />
      <div className="flip-scene max-w-lg mx-auto" onClick={() => !flipped && setFlipped(true)}>
        <AnimatePresence mode="wait">
          <motion.div
            key={word.id + '-' + idx}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -60 }}
            transition={{ duration: 0.25 }}
          >
            <div className={`flip-card cursor-pointer ${flipped ? 'flipped' : ''}`}>
              {/* 正面 */}
              <div className="flip-face relative rounded-3xl border border-line bg-card shadow-sm px-8 py-14 text-center min-h-72 grid place-items-center">
                <div>
                  <p className="text-xs tracking-[0.3em] text-ink-faint uppercase">{lang.toUpperCase()} · {level}</p>
                  <p className="font-display font-black text-5xl md:text-6xl mt-6">{word.term}</p>
                  {word.reading && <p className="text-ink-soft mt-3 text-lg">{word.reading}</p>}
                  <button
                    onClick={(e) => { e.stopPropagation(); speak(word.term, lang); }}
                    className="mt-6 mx-auto flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-ink-soft hover:border-accent hover:text-accent transition-colors"
                  >
                    <Volume2 size={16} /> 听发音
                  </button>
                  <p className="mt-6 text-xs text-ink-faint">点击卡片查看释义</p>
                </div>
                {word.phase >= 0 && (
                  <span className={`absolute top-4 left-4 text-[11px] px-2.5 py-1 rounded-full ${word.due ? 'bg-gold-soft text-gold' : 'bg-tea-soft text-tea'}`}>
                    {word.due ? '到期复习' : `记忆阶段 ${word.phase + 1}/6`}
                  </span>
                )}
              </div>
              {/* 背面 */}
              <div className="flip-face flip-back absolute inset-0 rounded-3xl border border-accent/30 bg-accent-soft/40 px-8 py-10 grid place-items-center">
                <div className="text-center">
                  <p className="font-display font-bold text-2xl">{word.term} <span className="text-ink-soft text-lg font-normal">{word.reading}</span></p>
                  <p className="text-accent font-semibold text-xl mt-3">{word.meaning}</p>
                  <div className="mt-6 rounded-2xl bg-card/80 border border-line px-5 py-4 text-left">
                    <p className="font-medium">{word.example}</p>
                    <p className="text-sm text-ink-soft mt-1">{word.example_tr}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {flipped && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="max-w-lg mx-auto mt-6 grid grid-cols-2 gap-3">
            <button onClick={() => answer(false)} className="rounded-xl border border-line bg-card py-3.5 font-semibold text-ink-soft hover:border-ink hover:text-ink transition-colors flex items-center justify-center gap-2">
              <X size={17} /> 没记住
            </button>
            <button onClick={() => answer(true)} className="rounded-xl bg-accent text-white py-3.5 font-semibold hover:bg-accent-deep transition-colors flex items-center justify-center gap-2">
              <Check size={17} /> 记住了
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      <p className="text-center text-xs text-ink-faint mt-5">{idx + 1} / {items.length} · 每张卡片都会进入间隔重复排期</p>
    </div>
  );
}

/* ================= 语法练习 ================= */
export function GrammarRunner({ lang, level, initialItems, lessonId, title, onExit }) {
  const { reportSession } = useAuth();
  const [items, setItems] = useState(null);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [feedback, setFeedback] = useState(null); // {correct, answer, explanation, xp}
  const [correct, setCorrect] = useState(0);
  const [xp, setXp] = useState(0);
  const [done, setDone] = useState(false);
  const [result, setResult] = useState(null);
  const startAt = useRef(Date.now());
  const [seed, setSeed] = useState(0);

  useEffect(() => {
    if (initialItems) { setItems(initialItems); return; }
    api(`/study/grammar/set?lang=${lang}&level=${level}`, { token: token() })
      .then((d) => setItems(d.items))
      .catch(() => setItems([]));
  }, [lang, level, initialItems, seed]);

  if (!items) return <LoadingBlock />;
  if (items.length === 0) return <EmptyBlock text="该级别暂无语法题" onExit={onExit} />;

  const q = items[idx];

  async function pick(i) {
    if (feedback) return;
    setPicked(i);
    try {
      const d = await api('/study/grammar/check', { method: 'POST', body: { exercise_id: q.id, choice: i }, token: token() });
      setFeedback(d);
      setXp((x) => x + d.xp);
      if (d.correct) setCorrect((c) => c + 1);
    } catch {
      setFeedback({ correct: false, answer: 0, explanation: '网络异常，答案未判定', xp: 1 });
    }
  }

  function next() {
    const total = items.length;
    if (idx + 1 >= total) {
      finish(correct, total);
    } else {
      setIdx((i) => i + 1);
      setPicked(null);
      setFeedback(null);
    }
  }

  async function finish(c, t) {
    const acc = t ? Math.round((c / t) * 100) : 0;
    const duration = Math.round((Date.now() - startAt.current) / 1000);
    let gained = 0;
    try {
      const r = await reportSession({ lang, module: 'grammar', xp, accuracy: acc, items_count: t, correct_count: c, duration_sec: duration });
      gained = r?.xp_gained || 0;
    } catch { /* ignore */ }
    if (lessonId) {
      try { await api('/progress/lesson', { method: 'POST', body: { lesson_id: lessonId, score: acc }, token: token() }); } catch { /* ignore */ }
    }
    setResult({ correct: c, total: t, xp: gained, acc });
    setDone(true);
  }

  if (done) {
    return (
      <StudySummary
        correct={result.correct} total={result.total} xpGained={result.xp} accuracy={result.acc}
        onExit={onExit}
        onRetry={() => { setDone(false); setIdx(0); setCorrect(0); setXp(0); setResult(null); setPicked(null); setFeedback(null); startAt.current = Date.now(); setSeed((s) => s + 1); }}
      />
    );
  }

  return (
    <div>
      <StudyHeader progress={((idx + (feedback ? 1 : 0)) / items.length) * 100} title={title} onExit={onExit} />
      <div className="max-w-xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div key={q.id + '-' + idx} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.25 }}>
            <p className="text-xs tracking-[0.3em] text-ink-faint uppercase text-center">{lang.toUpperCase()} · {level} · 语法</p>
            <h3 className="font-display font-bold text-2xl md:text-3xl text-center mt-4 leading-relaxed">{q.question}</h3>
            <div className="mt-8 space-y-3">
              {JSON.parse(q.options ?? q.options_json ?? '[]').map((opt, i) => {
                const isAnswer = feedback && feedback.answer === i;
                const isPickedWrong = feedback && picked === i && !feedback.correct;
                return (
                  <button
                    key={i}
                    onClick={() => pick(i)}
                    disabled={!!feedback}
                    className={`w-full rounded-2xl border px-5 py-4 text-left font-medium transition-all flex items-center justify-between gap-3
                      ${isAnswer ? 'border-tea bg-tea-soft text-tea' : isPickedWrong ? 'border-accent bg-accent-soft text-accent-deep' : feedback ? 'border-line bg-card text-ink-faint' : 'border-line bg-card hover:border-accent/50 hover:bg-accent-soft/30'}`}
                  >
                    <span><span className="inline-grid place-items-center w-6 h-6 rounded-md bg-cream text-xs font-bold mr-3">{String.fromCharCode(65 + i)}</span>{opt}</span>
                    {isAnswer && <Check size={18} />}
                    {isPickedWrong && <X size={18} />}
                  </button>
                );
              })}
            </div>

            <AnimatePresence>
              {feedback && (
                <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
                  <div className={`rounded-2xl border px-5 py-4 flex gap-3 ${feedback.correct ? 'border-tea/40 bg-tea-soft/60' : 'border-accent/40 bg-accent-soft/60'}`}>
                    <Lightbulb size={18} className={feedback.correct ? 'text-tea' : 'text-accent'} />
                    <div>
                      <p className={`font-semibold text-sm ${feedback.correct ? 'text-tea' : 'text-accent-deep'}`}>{feedback.correct ? '回答正确！' : '答错了，看看解析'}</p>
                      <p className="text-sm text-ink-soft mt-1 leading-relaxed">{feedback.explanation}</p>
                    </div>
                  </div>
                  <button onClick={next} className="mt-4 w-full rounded-xl bg-ink text-paper font-semibold py-3.5 hover:bg-accent-deep transition-colors flex items-center justify-center gap-2">
                    {idx + 1 >= items.length ? '查看结果' : '下一题'} <ArrowRight size={16} />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ================= 听力训练 ================= */
export function ListeningRunner({ lang, level, initialItems, lessonId, title, onExit }) {
  const { reportSession } = useAuth();
  const [items, setItems] = useState(null);
  const [itemIdx, setItemIdx] = useState(0);
  const [qIdx, setQIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [plays, setPlays] = useState(0);
  const [picked, setPicked] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [correct, setCorrect] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [xp, setXp] = useState(0);
  const [done, setDone] = useState(false);
  const [result, setResult] = useState(null);
  const [showScript, setShowScript] = useState(false);
  const startAt = useRef(Date.now());
  const [seed, setSeed] = useState(0);

  useEffect(() => {
    if (initialItems) { setItems(initialItems.map((it) => ({ ...it, questions: it.questions.map((q) => (typeof q === 'string' ? JSON.parse(q) : q)) }))); return; }
    api(`/study/listening/set?lang=${lang}&level=${level}`, { token: token() })
      .then((d) => setItems(d.items))
      .catch(() => setItems([]));
  }, [lang, level, initialItems, seed]);

  if (!items) return <LoadingBlock />;
  if (items.length === 0) return <EmptyBlock text="该级别暂无听力材料" onExit={onExit} />;

  const item = items[itemIdx];
  const questions = item.questions || [];
  const q = questions[qIdx];
  const totalQuestions = items.reduce((a, it) => a + it.questions.length, 0);

  async function play() {
    setPlaying(true);
    setPlays((p) => p + 1);
    await speak(item.script, lang, 0.92);
    setPlaying(false);
  }

  async function pick(i) {
    if (feedback) return;
    setPicked(i);
    try {
      const d = await api('/study/listening/check', { method: 'POST', body: { exercise_id: item.id, question_index: qIdx, choice: i }, token: token() });
      setFeedback(d);
      setXp((x) => x + d.xp);
      setAnswered((a) => a + 1);
      if (d.correct) setCorrect((c) => c + 1);
    } catch {
      setFeedback({ correct: false, answer: 0, xp: 1 });
    }
  }

  function next() {
    if (qIdx + 1 < questions.length) {
      setQIdx((i) => i + 1);
      setPicked(null);
      setFeedback(null);
      return;
    }
    if (itemIdx + 1 < items.length) {
      setItemIdx((i) => i + 1);
      setQIdx(0);
      setPicked(null);
      setFeedback(null);
      setPlays(0);
      setShowScript(false);
      return;
    }
    finish();
  }

  async function finish() {
    const acc = totalQuestions ? Math.round((correct / totalQuestions) * 100) : 0;
    const duration = Math.round((Date.now() - startAt.current) / 1000);
    let gained = 0;
    try {
      const r = await reportSession({ lang, module: 'listening', xp, accuracy: acc, items_count: totalQuestions, correct_count: correct, duration_sec: duration });
      gained = r?.xp_gained || 0;
    } catch { /* ignore */ }
    if (lessonId) {
      try { await api('/progress/lesson', { method: 'POST', body: { lesson_id: lessonId, score: acc }, token: token() }); } catch { /* ignore */ }
    }
    setResult({ correct, total: totalQuestions, xp: gained, acc });
    setDone(true);
  }

  if (done) {
    return (
      <StudySummary
        correct={result.correct} total={result.total} xpGained={result.xp} accuracy={result.acc}
        onExit={onExit}
        extra={<p className="text-xs text-ink-faint mt-4">多听几遍，语感是磨出来的</p>}
        onRetry={() => {
          setDone(false); setItemIdx(0); setQIdx(0); setCorrect(0); setAnswered(0); setXp(0);
          setResult(null); setPicked(null); setFeedback(null); setPlays(0); setShowScript(false);
          startAt.current = Date.now(); setSeed((s) => s + 1);
        }}
      />
    );
  }

  return (
    <div>
      <StudyHeader progress={(answered / totalQuestions) * 100} title={title} onExit={onExit} />
      <div className="max-w-xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div key={item.id + '-' + qIdx} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.25 }}>
            <p className="text-xs tracking-[0.3em] text-ink-faint uppercase text-center">{lang.toUpperCase()} · {level} · 听力 · 材料 {itemIdx + 1}/{items.length}</p>
            <h3 className="font-display font-bold text-2xl text-center mt-3">{item.title}</h3>

            {/* 播放器 */}
            <div className="mt-8 rounded-3xl border border-line bg-card p-6 flex items-center gap-5">
              <button
                onClick={play}
                disabled={playing}
                className={`relative grid place-items-center w-16 h-16 rounded-full text-white shrink-0 transition-colors ${playing ? 'bg-accent-deep pulse-ring' : 'bg-accent hover:bg-accent-deep'}`}
              >
                {playing ? <Square size={22} /> : <Play size={24} className="ml-0.5" />}
              </button>
              <div className="flex-1 min-w-0">
                <p className="font-semibold">{playing ? '正在播放…' : '点击播放对话'}</p>
                <p className="text-sm text-ink-faint mt-1">
                  {plays === 0 ? '先完整听一遍，再作答' : `已播放 ${plays} 次`}
                  {plays >= 2 && <button onClick={() => setShowScript((v) => !v)} className="ml-3 text-accent hover:underline">{showScript ? '隐藏原文' : '查看原文'}</button>}
                </p>
              </div>
            </div>
            <AnimatePresence>
              {showScript && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                  <p className="mt-3 rounded-2xl bg-cream/70 border border-line px-5 py-4 text-sm text-ink-soft leading-relaxed">{item.script}</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* 题目 */}
            <div className="mt-8">
              <p className="font-semibold">Q{qIdx + 1}. {q.q}</p>
              <div className="mt-4 space-y-3">
                {q.options.map((opt, i) => {
                  const isAnswer = feedback && feedback.answer === i;
                  const isPickedWrong = feedback && picked === i && !feedback.correct;
                  return (
                    <button
                      key={i}
                      onClick={() => pick(i)}
                      disabled={!!feedback}
                      className={`w-full rounded-2xl border px-5 py-3.5 text-left font-medium transition-all flex items-center justify-between
                        ${isAnswer ? 'border-tea bg-tea-soft text-tea' : isPickedWrong ? 'border-accent bg-accent-soft text-accent-deep' : feedback ? 'border-line bg-card text-ink-faint' : 'border-line bg-card hover:border-accent/50'}`}
                    >
                      <span><span className="inline-grid place-items-center w-6 h-6 rounded-md bg-cream text-xs font-bold mr-3">{String.fromCharCode(65 + i)}</span>{opt}</span>
                      {isAnswer && <Check size={18} />}
                      {isPickedWrong && <X size={18} />}
                    </button>
                  );
                })}
              </div>
              {feedback && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                  <p className={`mt-4 text-sm font-semibold ${feedback.correct ? 'text-tea' : 'text-accent-deep'}`}>
                    {feedback.correct ? '听得准！' : `正确答案：${String.fromCharCode(65 + feedback.answer)}`}
                  </p>
                  <button onClick={next} className="mt-4 w-full rounded-xl bg-ink text-paper font-semibold py-3.5 hover:bg-accent-deep transition-colors flex items-center justify-center gap-2">
                    {(qIdx + 1 < questions.length || itemIdx + 1 < items.length) ? '下一题' : '查看结果'} <ArrowRight size={16} />
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ================= 口语跟读 ================= */
export function SpeakingRunner({ lang, level, initialItems, lessonId, title, onExit }) {
  const { reportSession } = useAuth();
  const [items, setItems] = useState(null);
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState('ready'); // ready | listening | result
  const [score, setScore] = useState(null);
  const [transcript, setTranscript] = useState('');
  const [scores, setScores] = useState([]);
  const [xp, setXp] = useState(0);
  const [done, setDone] = useState(false);
  const [result, setResult] = useState(null);
  const startAt = useRef(Date.now());
  const [seed, setSeed] = useState(0);
  const supported = recognitionSupported();

  useEffect(() => {
    if (initialItems) { setItems(initialItems); return; }
    api(`/study/speaking/set?lang=${lang}&level=${level}`, { token: token() })
      .then((d) => setItems(d.items))
      .catch(() => setItems([]));
  }, [lang, level, initialItems, seed]);

  if (!items) return <LoadingBlock />;
  if (items.length === 0) return <EmptyBlock text="该级别暂无跟读句" onExit={onExit} />;

  const item = items[idx];

  async function demo() {
    await speak(item.sentence, lang, 0.85);
  }

  async function record() {
    setPhase('listening');
    setTranscript('');
    const r = await listenOnce(lang);
    if (r.ok && r.transcript) {
      const s = Math.max(similarity(r.transcript, item.sentence), similarity(r.transcript, item.reading || item.sentence));
      applyScore(s, r.transcript);
    } else {
      // 识别失败（无权限/无网络/不支持），切换自评
      setPhase('manual');
    }
  }

  function applyScore(s, tr) {
    setScore(s);
    setTranscript(tr);
    setPhase('result');
    const gained = Math.max(1, Math.round(s / 25));
    setXp((x) => x + gained);
  }

  function manualScore(s) {
    applyScore(s, '（自评模式）');
  }

  function next() {
    setScores((arr) => [...arr, score]);
    if (idx + 1 >= items.length) {
      finish([...scores, score]);
    } else {
      setIdx((i) => i + 1);
      setPhase('ready');
      setScore(null);
      setTranscript('');
    }
  }

  async function finish(allScores) {
    const avg = allScores.length ? Math.round(allScores.reduce((a, b) => a + b, 0) / allScores.length) : 0;
    const duration = Math.round((Date.now() - startAt.current) / 1000);
    let gained = 0;
    try {
      const r = await reportSession({ lang, module: 'speaking', xp, accuracy: avg, items_count: allScores.length, correct_count: allScores.filter((s) => s >= 60).length, duration_sec: duration });
      gained = r?.xp_gained || 0;
    } catch { /* ignore */ }
    if (lessonId) {
      try { await api('/progress/lesson', { method: 'POST', body: { lesson_id: lessonId, score: avg }, token: token() }); } catch { /* ignore */ }
    }
    setResult({ correct: allScores.filter((s) => s >= 60).length, total: allScores.length, xp: gained, acc: avg });
    setDone(true);
  }

  if (done) {
    return (
      <StudySummary
        correct={result.correct} total={result.total} xpGained={result.xp} accuracy={result.acc}
        onExit={onExit}
        extra={<p className="text-xs text-ink-faint mt-4">跟读平均相似度 {result.acc}% · 开口是学好口语的第一步</p>}
        onRetry={() => { setDone(false); setIdx(0); setScores([]); setXp(0); setResult(null); setPhase('ready'); setScore(null); setTranscript(''); startAt.current = Date.now(); setSeed((s) => s + 1); }}
      />
    );
  }

  const scoreColor = score >= 85 ? '#2e7d5b' : score >= 60 ? '#b98a24' : '#c9401a';
  const scoreLabel = score >= 85 ? '太棒了！' : score >= 60 ? '不错，还可以更流畅' : '再试一次，注意听示范';

  return (
    <div>
      <StudyHeader progress={((idx + (phase === 'result' ? 1 : 0)) / items.length) * 100} title={title} onExit={onExit} />
      <div className="max-w-xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div key={item.id + '-' + idx} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.25 }}>
            <p className="text-xs tracking-[0.3em] text-ink-faint uppercase text-center">{lang.toUpperCase()} · {level} · 口语 · {idx + 1}/{items.length}</p>
            <p className="text-center text-ink-soft mt-4">读出下面这句话：</p>
            <div className="mt-4 rounded-3xl border border-line bg-card px-8 py-10 text-center">
              <p className="font-display font-bold text-3xl md:text-4xl leading-relaxed">{item.sentence}</p>
              {item.reading && <p className="text-ink-faint mt-3">{item.reading}</p>}
              <p className="text-sm text-ink-soft mt-4">{item.meaning}</p>
              <button onClick={demo} className="mt-6 inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-ink-soft hover:border-accent hover:text-accent transition-colors">
                <Volume2 size={15} /> 听示范
              </button>
            </div>

            {item.tip && (
              <p className="mt-3 text-xs text-ink-faint text-center flex items-center justify-center gap-1.5">
                <Lightbulb size={13} className="text-gold" /> {item.tip}
              </p>
            )}

            {/* 录音区 */}
            <div className="mt-8">
              {phase === 'ready' && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  onClick={record}
                  className="w-full rounded-2xl bg-accent text-white font-semibold py-4 hover:bg-accent-deep transition-colors flex items-center justify-center gap-2.5"
                >
                  <Mic size={19} /> {supported ? '按住节奏，点击开始跟读' : '开始跟读（将使用自评模式）'}
                </motion.button>
              )}

              {phase === 'listening' && (
                <div className="rounded-2xl border border-accent/40 bg-accent-soft/50 py-6 text-center">
                  <div className="inline-flex items-center justify-center relative">
                    <span className="grid place-items-center w-14 h-14 rounded-full bg-accent text-white pulse-ring"><Mic size={22} /></span>
                  </div>
                  <p className="mt-3 font-semibold text-accent-deep">正在聆听，请大声朗读…</p>
                </div>
              )}

              {phase === 'manual' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-2xl border border-line bg-card p-5 text-center">
                  <p className="text-sm text-ink-soft flex items-center justify-center gap-2"><Keyboard size={15} /> 当前浏览器不支持语音识别，请自评：</p>
                  <div className="mt-4 grid grid-cols-3 gap-3">
                    <button onClick={() => manualScore(90)} className="rounded-xl border border-tea/40 bg-tea-soft text-tea font-semibold py-3 hover:border-tea transition-colors">读得很棒</button>
                    <button onClick={() => manualScore(65)} className="rounded-xl border border-gold/40 bg-gold-soft text-gold font-semibold py-3 hover:border-gold transition-colors">基本流畅</button>
                    <button onClick={() => manualScore(30)} className="rounded-xl border border-accent/40 bg-accent-soft text-accent-deep font-semibold py-3 hover:border-accent transition-colors">需要练习</button>
                  </div>
                </motion.div>
              )}

              {phase === 'result' && (
                <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-line bg-card p-6">
                  <div className="flex items-center gap-6">
                    <div className="relative grid place-items-center">
                      <svg width="84" height="84" className="-rotate-90">
                        <circle cx="42" cy="42" r="36" fill="none" stroke="#eee7d8" strokeWidth="8" />
                        <motion.circle
                          cx="42" cy="42" r="36" fill="none" stroke={scoreColor} strokeWidth="8" strokeLinecap="round"
                          strokeDasharray={2 * Math.PI * 36}
                          initial={{ strokeDashoffset: 2 * Math.PI * 36 }}
                          animate={{ strokeDashoffset: 2 * Math.PI * 36 * (1 - score / 100) }}
                          transition={{ duration: 0.9, ease: 'easeOut' }}
                        />
                      </svg>
                      <span className="absolute font-display font-black text-xl" style={{ color: scoreColor }}>{score}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold" style={{ color: scoreColor }}>{scoreLabel}</p>
                      <p className="text-sm text-ink-soft mt-1.5">听到你说：<span className="text-ink font-medium">「{transcript}」</span></p>
                    </div>
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <button onClick={record} className="rounded-xl border border-line py-3 text-sm font-semibold text-ink-soft hover:border-accent hover:text-accent transition-colors flex items-center justify-center gap-2">
                      <RotateCcw size={15} /> 再读一次
                    </button>
                    <button onClick={next} className="rounded-xl bg-ink text-paper py-3 text-sm font-semibold hover:bg-accent-deep transition-colors flex items-center justify-center gap-2">
                      {idx + 1 >= items.length ? '查看结果' : '下一句'} <ArrowRight size={15} />
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function LoadingBlock() {
  return (
    <div className="py-24 text-center">
      <div className="inline-block w-8 h-8 border-3 border-line border-t-accent rounded-full animate-spin" />
      <p className="text-sm text-ink-faint mt-4">正在准备练习…</p>
    </div>
  );
}

function EmptyBlock({ text, onExit }) {
  return (
    <div className="py-24 text-center">
      <p className="text-ink-soft">{text}</p>
      <button onClick={onExit} className="mt-5 text-sm text-accent font-semibold hover:underline">返回</button>
    </div>
  );
}
