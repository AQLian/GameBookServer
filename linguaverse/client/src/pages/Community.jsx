import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Send, Trophy, Flame, Crown, Medal } from 'lucide-react';
import { api } from '../lib/api.js';
import { useAuth } from '../store/AuthContext.jsx';
import { Avatar, LangTag } from '../components/ui.jsx';
import { LANGS, timeAgo } from '../lib/constants.js';

const token = () => localStorage.getItem('lv_token');
const TAGS = [
  { code: 'all', label: '全部' },
  ...LANGS.map((l) => ({ code: l.code, label: l.name })),
];

export default function Community() {
  const { user, notify, celebrateBadges } = useAuth();
  const [tag, setTag] = useState('all');
  const [posts, setPosts] = useState(null);
  const [board, setBoard] = useState(null);
  const [draft, setDraft] = useState('');
  const [posting, setPosting] = useState(false);
  const [commentDraft, setCommentDraft] = useState({});
  const commentRef = useRef(null);

  async function load() {
    const d = await api(`/community/posts?tag=${tag}`, { token: token() }).catch(() => null);
    if (d) setPosts(d.posts);
  }
  useEffect(() => { load(); }, [tag]);
  useEffect(() => {
    api('/community/leaderboard').then(setBoard).catch(() => {});
  }, []);

  async function publish() {
    if (!draft.trim() || posting) return;
    setPosting(true);
    try {
      const d = await api('/community/posts', { method: 'POST', body: { content: draft.trim(), lang_tag: tag === 'all' ? 'all' : tag }, token: token() });
      setDraft('');
      await load();
      if (d.newBadges?.length) setTimeout(() => celebrateBadges(d.newBadges), 500);
    } catch (e) {
      notify(e.message, 'error');
    } finally {
      setPosting(false);
    }
  }

  async function like(post) {
    // 乐观更新
    setPosts((ps) => ps.map((p) => p.id === post.id ? { ...p, liked_by_me: !p.liked_by_me, like_count: p.like_count + (p.liked_by_me ? -1 : 1) } : p));
    try {
      const d = await api(`/community/posts/${post.id}/like`, { method: 'POST', token: token() });
      if (d.newBadges?.length) setTimeout(() => celebrateBadges(d.newBadges), 500);
    } catch {
      load();
    }
  }

  async function comment(post) {
    const text = (commentDraft[post.id] || '').trim();
    if (!text) return;
    try {
      await api(`/community/posts/${post.id}/comments`, { method: 'POST', body: { content: text }, token: token() });
      setCommentDraft((c) => ({ ...c, [post.id]: '' }));
      load();
    } catch (e) {
      notify(e.message, 'error');
    }
  }

  return (
    <div className="p-5 lg:p-8 max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display font-black text-3xl lg:text-4xl">学习社区</h1>
        <p className="text-ink-soft mt-2">打卡、提问、组队 —— 一个人学得快，一群人走得远</p>
      </motion.div>

      <div className="mt-6 grid lg:grid-cols-3 gap-6">
        {/* 动态流 */}
        <div className="lg:col-span-2 space-y-5">
          {/* 发布框 */}
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-line bg-card p-5">
            <div className="flex gap-3">
              <Avatar name={user?.username} hue={user?.avatar_hue} size={40} />
              <div className="flex-1">
                <textarea
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  rows={2}
                  maxLength={500}
                  placeholder="分享今天的学习心得，或向社区提问…"
                  className="w-full resize-none bg-transparent outline-none text-sm placeholder:text-ink-faint"
                />
                <div className="flex items-center justify-between mt-2 border-t border-line pt-3">
                  <div className="flex gap-1.5">
                    {TAGS.map((t) => (
                      <button key={t.code} onClick={() => setTag(t.code)} className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${tag === t.code ? 'bg-ink text-paper' : 'bg-cream text-ink-soft hover:bg-line/60'}`}>
                        {t.label}
                      </button>
                    ))}
                  </div>
                  <button onClick={publish} disabled={!draft.trim() || posting} className="inline-flex items-center gap-1.5 rounded-xl bg-accent text-white text-sm font-semibold px-4 py-2 hover:bg-accent-deep transition-colors disabled:opacity-40">
                    <Send size={14} /> 发布
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 动态列表 */}
          {!posts ? (
            <div className="space-y-4">{[...Array(3)].map((_, i) => <div key={i} className="h-40 rounded-3xl bg-cream animate-pulse" />)}</div>
          ) : posts.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-line py-16 text-center text-ink-faint text-sm">还没有相关动态，发第一条吧</div>
          ) : (
            posts.map((p, i) => (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.05, 0.3) }}
                className="rounded-3xl border border-line bg-card p-5"
              >
                <div className="flex items-center gap-3">
                  <Avatar name={p.author_name} hue={p.avatar_hue} size={40} />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm flex items-center gap-2">
                      {p.author_name}
                      {p.author_is_bot ? <span className="text-[10px] px-1.5 py-0.5 rounded bg-cream text-ink-faint">学习官</span> : null}
                      {p.author_id === user.id ? <span className="text-[10px] px-1.5 py-0.5 rounded bg-accent-soft text-accent">我</span> : null}
                    </p>
                    <p className="text-xs text-ink-faint">{timeAgo(p.created_at)} · {p.author_xp} XP</p>
                  </div>
                  <LangTag tag={p.lang_tag} />
                </div>
                <p className="text-sm leading-relaxed mt-3.5 whitespace-pre-wrap">{p.content}</p>

                {/* 互动条 */}
                <div className="flex items-center gap-5 mt-4 pt-3 border-t border-line text-sm">
                  <button onClick={() => like(p)} className={`flex items-center gap-1.5 transition-colors ${p.liked_by_me ? 'text-accent' : 'text-ink-faint hover:text-accent'}`}>
                    <Heart size={16} fill={p.liked_by_me ? 'currentColor' : 'none'} /> {p.like_count}
                  </button>
                  <button onClick={() => commentRef.current?.focus?.()} className="flex items-center gap-1.5 text-ink-faint hover:text-ink transition-colors">
                    <MessageCircle size={16} /> {p.comments?.length || 0}
                  </button>
                </div>

                {/* 评论 */}
                {(p.comments?.length > 0 || commentDraft[p.id] !== undefined) && (
                  <div className="mt-3 space-y-2.5">
                    {p.comments.map((c) => (
                      <div key={c.id} className="flex gap-2.5 bg-cream/50 rounded-2xl px-3.5 py-2.5">
                        <Avatar name={c.username} hue={c.avatar_hue} size={26} />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold">{c.username} <span className="text-ink-faint font-normal ml-1">{timeAgo(c.created_at)}</span></p>
                          <p className="text-sm text-ink-soft mt-0.5">{c.content}</p>
                        </div>
                      </div>
                    ))}
                    <div className="flex gap-2">
                      <input
                        ref={commentRef}
                        value={commentDraft[p.id] || ''}
                        onChange={(e) => setCommentDraft((c) => ({ ...c, [p.id]: e.target.value }))}
                        onKeyDown={(e) => { if (e.key === 'Enter') comment(p); }}
                        placeholder="友善地回应一句…"
                        className="flex-1 rounded-xl border border-line bg-paper px-3.5 py-2 text-sm outline-none focus:border-accent/50"
                      />
                      <button onClick={() => comment(p)} className="rounded-xl bg-ink text-paper px-4 text-sm font-semibold hover:bg-accent-deep transition-colors">回复</button>
                    </div>
                  </div>
                )}
                {p.comments?.length > 0 && commentDraft[p.id] === undefined && (
                  <button onClick={() => setCommentDraft((c) => ({ ...c, [p.id]: '' }))} className="mt-3 text-xs text-accent font-semibold hover:underline">写评论…</button>
                )}
              </motion.article>
            ))
          )}
        </div>

        {/* 排行榜 */}
        <div className="space-y-5">
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-3xl border border-line bg-card p-6">
            <h2 className="font-display font-bold text-xl flex items-center gap-2">
              <Trophy size={19} className="text-gold" /> 经验排行榜
            </h2>
            <p className="text-xs text-ink-faint mt-1">全站 XP Top 10</p>
            <div className="mt-4 space-y-1">
              {(board || []).map((u) => {
                const me = u.id === user.id;
                return (
                  <div key={u.id} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 ${me ? 'bg-accent-soft border border-accent/20' : 'hover:bg-cream/60'} transition-colors`}>
                    <span className={`grid place-items-center w-7 h-7 rounded-lg text-xs font-bold shrink-0 ${u.rank === 1 ? 'bg-gold-soft text-gold' : u.rank === 2 ? 'bg-cream text-ink-soft' : u.rank === 3 ? 'bg-accent-soft text-accent' : 'text-ink-faint'}`}>
                      {u.rank <= 3 ? (u.rank === 1 ? <Crown size={14} /> : u.rank === 2 ? <Medal size={14} /> : <Medal size={14} />) : u.rank}
                    </span>
                    <Avatar name={u.username} hue={u.avatar_hue} size={32} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{u.username}{me && <span className="text-accent text-xs ml-1">（我）</span>}</p>
                      <p className="text-[11px] text-ink-faint flex items-center gap-1"><Flame size={10} className="text-accent" />{u.streak} 天 · {u.xp} XP</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="rounded-3xl bg-ink text-paper p-6">
            <p className="font-display font-bold text-lg">社区公约</p>
            <ul className="mt-3 space-y-2 text-sm text-white/70 leading-relaxed list-disc list-inside">
              <li>鼓励为主，提问不丢人</li>
              <li>标注语言标签，方便同好找到你</li>
              <li>坚持打卡，连胜火焰会说话</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
