import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Globe2, Mail, Lock, User as UserIcon, ArrowRight } from 'lucide-react';
import { useAuth } from '../store/AuthContext.jsx';
import { LANGS } from '../lib/constants.js';
import { Logo } from '../components/ui.jsx';

export default function AuthPage() {
  const [params] = useSearchParams();
  const [mode, setMode] = useState(params.get('mode') === 'register' ? 'register' : 'login');
  const { login, register } = useAuth();
  const nav = useNavigate();

  const [form, setForm] = useState({ username: '', email: '', password: '', target_lang: 'en' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      if (mode === 'register') {
        await register(form);
      } else {
        await login(form.identifier ?? form.email, form.password);
      }
      nav('/app');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* 左侧品牌视觉 */}
      <div className="relative hidden lg:block overflow-hidden bg-[#17130d] grain">
        <motion.div
          className="absolute -top-32 -right-32 w-[34rem] h-[34rem] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(201,64,26,0.24) 0%, rgba(201,64,26,0) 65%)' }}
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <div className="absolute bottom-[-8rem] left-[-8rem] w-[28rem] h-[28rem] rounded-full" style={{ background: 'radial-gradient(circle, rgba(185,138,36,0.14) 0%, rgba(185,138,36,0) 60%)' }} />
        <div className="absolute inset-0 overflow-hidden select-none pointer-events-none" aria-hidden="true">
          <motion.span initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 1.4 }} className="absolute right-[8%] top-[16%] font-display font-black text-[13rem] leading-none text-white/[0.05]">あ</motion.span>
          <motion.span initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 1.4 }} className="absolute left-[10%] bottom-[10%] font-display font-black text-[9rem] leading-none text-white/[0.04]">한</motion.span>
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.8 }} className="absolute right-[14%] top-[24%]">
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} className="rounded-2xl rounded-tl-sm bg-white/95 backdrop-blur px-4 py-2.5 shadow-xl">
            <p className="font-display font-bold">Hello, world!</p>
            <p className="text-xs text-ink-faint">你好，世界 · 英语</p>
          </motion.div>
        </motion.div>

        <div className="relative z-10 h-full flex flex-col justify-between p-10 text-paper">
          <Link to="/"><Logo /></Link>
          <div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="font-display font-black text-5xl leading-tight">
              学语言这件事，<br />交给沉浸感
            </motion.h1>
            <p className="mt-5 text-white/75 max-w-md">
              分级课程、四大互动模块、个性化路径与社区激励，从今天的第一句问候开始。
            </p>
          </div>
          <p className="text-white/50 text-sm">英语 · 日语 · 韩语 | CEFR A1–C1</p>
        </div>
      </div>

      {/* 右侧表单 */}
      <div className="flex items-center justify-center px-5 py-12 bg-paper">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="w-full max-w-md">
          <div className="lg:hidden mb-8"><Link to="/"><Logo /></Link></div>

          <div className="flex rounded-full border border-line bg-card p-1 text-sm font-semibold">
            <button onClick={() => setMode('login')} className={`flex-1 rounded-full py-2.5 transition-colors ${mode === 'login' ? 'bg-ink text-paper' : 'text-ink-soft hover:text-ink'}`}>登录</button>
            <button onClick={() => setMode('register')} className={`flex-1 rounded-full py-2.5 transition-colors ${mode === 'register' ? 'bg-ink text-paper' : 'text-ink-soft hover:text-ink'}`}>注册</button>
          </div>

          <h2 className="font-display font-bold text-3xl mt-8">
            {mode === 'login' ? '欢迎回来' : '开启你的语言之旅'}
          </h2>
          <p className="text-ink-soft mt-2 text-sm">
            {mode === 'login' ? '继续今天的学习，连胜在等你' : '一分钟创建账号，立即定级开学'}
          </p>

          <form onSubmit={submit} className="mt-8 space-y-4">
            {mode === 'register' && (
              <Field icon={UserIcon} label="昵称">
                <input value={form.username} onChange={set('username')} placeholder="你的昵称（2–20 字）" className="w-full bg-transparent outline-none text-sm" required />
              </Field>
            )}
            {mode === 'register' ? (
              <Field icon={Mail} label="邮箱">
                <input type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" className="w-full bg-transparent outline-none text-sm" required />
              </Field>
            ) : (
              <Field icon={Mail} label="账号">
                <input value={form.identifier ?? form.email} onChange={(e) => setForm((f) => ({ ...f, identifier: e.target.value, email: e.target.value }))} placeholder="昵称或邮箱" className="w-full bg-transparent outline-none text-sm" required />
              </Field>
            )}
            <Field icon={Lock} label="密码">
              <input type="password" value={form.password} onChange={set('password')} placeholder="至少 6 位" className="w-full bg-transparent outline-none text-sm" required />
            </Field>

            {mode === 'register' && (
              <div>
                <p className="text-xs font-semibold text-ink-soft mb-2 flex items-center gap-1.5"><Globe2 size={14} /> 想先学哪门语言？</p>
                <div className="grid grid-cols-3 gap-2">
                  {LANGS.map((l) => (
                    <button
                      type="button"
                      key={l.code}
                      onClick={() => setForm((f) => ({ ...f, target_lang: l.code }))}
                      className={`rounded-xl border px-3 py-2.5 text-sm font-semibold transition-all ${form.target_lang === l.code ? 'border-accent bg-accent-soft text-accent-deep' : 'border-line bg-card text-ink-soft hover:border-ink-faint'}`}
                    >
                      {l.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {error && <p className="text-sm text-accent bg-accent-soft rounded-xl px-4 py-2.5">{error}</p>}

            <button
              type="submit"
              disabled={busy}
              className="group w-full rounded-xl bg-accent text-white font-semibold py-3.5 hover:bg-accent-deep transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {busy ? '请稍候…' : mode === 'login' ? '登录' : '创建账号'}
              {!busy && <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />}
            </button>
          </form>

          <p className="mt-6 text-sm text-ink-faint text-center">
            {mode === 'login' ? '还没有账号？' : '已有账号？'}
            <button onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); }} className="text-accent font-semibold ml-1 hover:underline">
              {mode === 'login' ? '免费注册' : '直接登录'}
            </button>
          </p>
        </motion.div>
      </div>
    </div>
  );
}

function Field({ icon: Icon, label, children }) {
  return (
    <label className="block rounded-xl border border-line bg-card px-4 py-3 focus-within:border-accent/60 transition-colors">
      <span className="flex items-center gap-1.5 text-xs font-semibold text-ink-faint"><Icon size={13} /> {label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}
