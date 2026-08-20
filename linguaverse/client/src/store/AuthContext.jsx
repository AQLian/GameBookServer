import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { api } from '../lib/api.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toasts, setToasts] = useState([]);
  const [badgeCelebration, setBadgeCelebration] = useState(null);
  const toastId = useRef(0);

  useEffect(() => {
    const token = localStorage.getItem('lv_token');
    const cached = localStorage.getItem('lv_user');
    if (cached) { try { setUser(JSON.parse(cached)); } catch { /* ignore */ } }
    if (token) {
      api('/auth/me', { token })
        .then((d) => { setUser(d.user); localStorage.setItem('lv_user', JSON.stringify(d.user)); })
        .catch(() => { localStorage.removeItem('lv_token'); localStorage.removeItem('lv_user'); setUser(null); })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const applyUser = useCallback((u) => {
    setUser(u);
    if (u) localStorage.setItem('lv_user', JSON.stringify(u));
    else { localStorage.removeItem('lv_user'); localStorage.removeItem('lv_token'); }
  }, []);

  const notify = useCallback((message, kind = 'xp') => {
    const id = ++toastId.current;
    setToasts((t) => [...t, { id, message, kind }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2600);
  }, []);

  const celebrateBadges = useCallback((badges) => {
    if (badges && badges.length) setBadgeCelebration(badges[0]);
  }, []);

  const login = useCallback(async (identifier, password) => {
    const d = await api('/auth/login', { method: 'POST', body: { identifier, password } });
    localStorage.setItem('lv_token', d.token);
    applyUser(d.user);
    return d;
  }, [applyUser]);

  const register = useCallback(async (payload) => {
    const d = await api('/auth/register', { method: 'POST', body: payload });
    localStorage.setItem('lv_token', d.token);
    applyUser(d.user);
    if (d.newBadges?.length) setTimeout(() => celebrateBadges(d.newBadges), 600);
    return d;
  }, [applyUser, celebrateBadges]);

  const logout = useCallback(() => {
    localStorage.removeItem('lv_token');
    applyUser(null);
  }, [applyUser]);

  /** 学习会话统一上报：更新用户数据并弹出奖励提示 */
  const reportSession = useCallback(async (payload) => {
    const token = localStorage.getItem('lv_token');
    if (!token) return null;
    const d = await api('/study/session', { method: 'POST', body: payload, token });
    applyUser(d.user);
    if (d.xp_gained > 0) notify(`+${d.xp_gained} XP`);
    if (d.newBadges?.length) setTimeout(() => celebrateBadges(d.newBadges), 700);
    return d;
  }, [applyUser, notify, celebrateBadges]);

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, applyUser, notify, celebrateBadges, reportSession, toasts, badgeCelebration, setBadgeCelebration }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
