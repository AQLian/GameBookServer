import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LayoutDashboard, GraduationCap, Dumbbell, Route as RouteIcon, MessagesSquare, Trophy,
  Flame, Zap, LogOut, X, BadgeCheck, ChevronDown,
} from 'lucide-react';
import { useAuth } from '../../store/AuthContext.jsx';
import { Avatar, Logo } from '../ui.jsx';

const NAV = [
  { to: '/app', end: true, icon: LayoutDashboard, label: '学习中心', en: 'Home' },
  { to: '/app/courses', icon: GraduationCap, label: '分级课程', en: 'Courses' },
  { to: '/app/practice', icon: Dumbbell, label: '练习模块', en: 'Practice' },
  { to: '/app/path', icon: RouteIcon, label: '学习路径', en: 'My Path' },
  { to: '/app/community', icon: MessagesSquare, label: '学习社区', en: 'Community' },
  { to: '/app/achievements', icon: Trophy, label: '成就墙', en: 'Achievements' },
];

export default function AppShell() {
  const { user, logout, toasts, badgeCelebration, setBadgeCelebration } = useAuth();
  const nav = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const close = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  return (
    <div className="min-h-screen bg-paper flex">
      {/* ============ 侧边栏 ============ */}
      <aside className="fixed inset-y-0 left-0 z-40 w-60 hidden lg:flex flex-col border-r border-line bg-card">
        <div className="h-16 flex items-center px-6 border-b border-line">
          <Link to="/"><Logo /></Link>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.end}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${isActive ? 'bg-ink text-paper' : 'text-ink-soft hover:bg-cream hover:text-ink'}`
              }
            >
              <n.icon size={18} strokeWidth={1.9} />
              <span className="flex-1">{n.label}</span>
              <span className={`text-[10px] tracking-widest uppercase ${''} opacity-50`}>{n.en}</span>
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-line">
          <div className="rounded-2xl bg-cream/70 border border-line p-4">
            <div className="flex items-center gap-3">
              <Avatar name={user?.username} hue={user?.avatar_hue} size={38} />
              <div className="min-w-0">
                <p className="font-semibold text-sm truncate">{user?.username}</p>
                <p className="text-xs text-ink-faint flex items-center gap-1"><Zap size={11} className="text-gold" />{user?.xp} XP</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* ============ 移动端底部导航 ============ */}
      <nav className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-card border-t border-line flex">
        {NAV.slice(0, 5).map((n) => (
          <NavLink
            key={n.to}
            to={n.to}
            end={n.end}
            className={({ isActive }) => `flex-1 flex flex-col items-center gap-1 py-2.5 text-[10px] ${isActive ? 'text-accent' : 'text-ink-faint'}`}
          >
            <n.icon size={20} strokeWidth={1.9} />
            {n.label}
          </NavLink>
        ))}
      </nav>

      {/* ============ 主区域 ============ */}
      <div className="flex-1 lg:ml-60 min-w-0 flex flex-col">
        {/* 顶栏 */}
        <header className="sticky top-0 z-30 h-16 bg-paper/85 backdrop-blur border-b border-line flex items-center justify-between px-5 lg:px-8">
          <div className="lg:hidden"><Link to="/"><Logo compact /></Link></div>
          <div className="hidden lg:flex items-center gap-5 text-sm">
            <span className="flex items-center gap-1.5 text-ink-soft"><Flame size={17} className="text-accent" /><b className="text-ink">{user?.streak}</b> 天连胜</span>
            <span className="flex items-center gap-1.5 text-ink-soft"><Zap size={17} className="text-gold" /><b className="text-ink">{user?.xp}</b> XP</span>
          </div>
          <div className="relative" ref={menuRef}>
            <button onClick={() => setMenuOpen((v) => !v)} className="flex items-center gap-2.5 rounded-full border border-line bg-card pl-1 pr-3 py-1 hover:border-ink-faint transition-colors">
              <Avatar name={user?.username} hue={user?.avatar_hue} size={32} />
              <span className="text-sm font-medium max-w-24 truncate hidden sm:block">{user?.username}</span>
              <ChevronDown size={15} className="text-ink-faint" />
            </button>
            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-52 rounded-2xl border border-line bg-card shadow-xl overflow-hidden"
                >
                  <div className="px-4 py-3 border-b border-line">
                    <p className="text-sm font-semibold truncate">{user?.username}</p>
                    <p className="text-xs text-ink-faint mt-0.5">{user?.email}</p>
                  </div>
                  <Link to="/app/achievements" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-cream transition-colors">
                    <Trophy size={15} className="text-gold" /> 成就与统计
                  </Link>
                  <button onClick={() => { logout(); nav('/'); }} className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-accent hover:bg-accent-soft transition-colors">
                    <LogOut size={15} /> 退出登录
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </header>

        <main className="flex-1 pb-20 lg:pb-0">
          <Outlet />
        </main>
      </div>

      {/* ============ XP Toast ============ */}
      <div className="fixed top-20 right-5 z-[60] flex flex-col gap-2 items-end pointer-events-none">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: -14, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 26 }}
              className="rounded-full bg-ink text-paper text-sm font-bold px-5 py-2.5 shadow-xl flex items-center gap-2"
            >
              <Zap size={15} className="text-gold" /> {t.message}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* ============ 徽章庆祝 ============ */}
      <AnimatePresence>
        {badgeCelebration && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] grid place-items-center bg-ink/50 backdrop-blur-sm p-5"
            onClick={() => setBadgeCelebration(null)}
          >
            <motion.div
              initial={{ scale: 0.7, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="relative rounded-3xl bg-card border border-line p-10 text-center max-w-sm w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* 简易纸屑 */}
              {[...Array(12)].map((_, i) => (
                <motion.span
                  key={i}
                  className="absolute left-1/2 top-1/2 w-2 h-2 rounded-sm"
                  style={{ background: ['#c9401a', '#b98a24', '#2e7d5b', '#1d1a14'][i % 4] }}
                  initial={{ x: 0, y: 0, opacity: 1 }}
                  animate={{ x: Math.cos((i / 12) * Math.PI * 2) * (110 + Math.random() * 60), y: Math.sin((i / 12) * Math.PI * 2) * (110 + Math.random() * 60), opacity: 0, rotate: 360 }}
                  transition={{ duration: 1.1, ease: 'easeOut' }}
                />
              ))}
              <motion.div
                initial={{ rotate: -12, scale: 0 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ delay: 0.15, type: 'spring', stiffness: 260, damping: 16 }}
                className="mx-auto grid place-items-center w-24 h-24 rounded-full bg-gold-soft text-gold"
              >
                <BadgeCheck size={46} strokeWidth={1.6} />
              </motion.div>
              <p className="text-xs tracking-[0.3em] text-ink-faint mt-6 uppercase">Badge Unlocked</p>
              <h3 className="font-display font-black text-3xl mt-2">「{badgeCelebration.name}」</h3>
              <p className="text-ink-soft text-sm mt-3">{badgeCelebration.description}</p>
              <button onClick={() => setBadgeCelebration(null)} className="mt-7 w-full rounded-xl bg-ink text-paper font-semibold py-3 hover:bg-accent-deep transition-colors">
                收下徽章
              </button>
              <button onClick={() => setBadgeCelebration(null)} className="absolute top-4 right-4 text-ink-faint hover:text-ink transition-colors"><X size={18} /></button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
