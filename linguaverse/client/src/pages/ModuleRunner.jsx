import { useState, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { LANGS, LANG_NAMES, LEVELS, MODULE_NAMES } from '../lib/constants.js';
import { useAuth } from '../store/AuthContext.jsx';
import { VocabRunner, GrammarRunner, ListeningRunner, SpeakingRunner } from '../components/study/runners.jsx';

export default function ModuleRunner() {
  const { module } = useParams();
  const [params, setParams] = useSearchParams();
  const { user } = useAuth();

  const [lang, setLang] = useState(params.get('lang') || user?.target_lang || 'en');
  const [level, setLevel] = useState(params.get('level') || 'A1');
  const [started, setStarted] = useState(false);

  // URL 参数变化时同步（例如从学习路径跳转）
  useEffect(() => {
    const l = params.get('lang');
    const v = params.get('level');
    if (l) setLang(l);
    if (v) setLevel(v);
    if (l && v && !started) setStarted(true);
  }, [params]);

  const moduleName = MODULE_NAMES[module];
  if (!moduleName) return <div className="p-8 text-center text-ink-soft">未知模块</div>;

  const langMeta = LANGS.find((l) => l.code === lang);
  const common = {
    lang,
    level,
    title: `${LANG_NAMES[lang]} ${level} · ${moduleName} · 自由练习`,
    onExit: () => setStarted(false),
  };

  return (
    <div className="p-5 lg:p-8 max-w-2xl mx-auto">
      {!started ? (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-line bg-card p-8">
          <p className="text-xs tracking-[0.3em] text-ink-faint uppercase">{langMeta.native}</p>
          <h1 className="font-display font-black text-3xl mt-2">{moduleName}</h1>
          <p className="text-ink-soft mt-2 text-sm leading-relaxed">
            {module === 'vocabulary' && '平台将按间隔重复算法为你组卷：到期复习词优先，新词补足，每次 10 词。'}
            {module === 'grammar' && '随机抽取 5 道该级别语法题，即时判定并附中文精讲。'}
            {module === 'listening' && '两段情景对话，语音朗读。先完整听一遍再作答，播放两次后可查看原文。'}
            {module === 'speaking' && '三句跟读，听示范后开口朗读，语音识别给出相似度评分。'}
          </p>

          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-semibold text-ink-soft mb-2">选择语言</p>
              <div className="grid grid-cols-3 gap-2">
                {LANGS.map((l) => (
                  <button key={l.code} onClick={() => setLang(l.code)} className={`rounded-xl border py-2.5 text-sm font-semibold transition-all ${lang === l.code ? 'border-accent bg-accent-soft text-accent-deep' : 'border-line hover:border-ink-faint text-ink-soft'}`}>
                    {l.name}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-ink-soft mb-2">选择级别</p>
              <div className="grid grid-cols-5 gap-2">
                {LEVELS.map((lv) => (
                  <button key={lv} onClick={() => setLevel(lv)} className={`rounded-xl border py-2.5 text-sm font-display font-bold transition-all ${level === lv ? 'border-accent bg-accent-soft text-accent-deep' : 'border-line hover:border-ink-faint text-ink-soft'}`}>
                    {lv}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button onClick={() => setStarted(true)} className="mt-8 w-full rounded-xl bg-accent text-white font-semibold py-4 hover:bg-accent-deep transition-colors">
            开始练习（{LANG_NAMES[lang]} {level}）
          </button>
          <Link to="/app/practice" className="block text-center text-xs text-ink-faint mt-4 hover:text-accent transition-colors">← 换个模块</Link>
        </motion.div>
      ) : module === 'vocabulary' ? (
        <VocabRunner key={`${lang}-${level}`} {...common} />
      ) : module === 'grammar' ? (
        <GrammarRunner key={`${lang}-${level}`} {...common} />
      ) : module === 'listening' ? (
        <ListeningRunner key={`${lang}-${level}`} {...common} />
      ) : (
        <SpeakingRunner key={`${lang}-${level}`} {...common} />
      )}
    </div>
  );
}
