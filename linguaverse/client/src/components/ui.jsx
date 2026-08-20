import { motion } from 'framer-motion';
import { LANG_NAMES } from '../lib/constants.js';

export function Logo({ compact = false }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span className="grid place-items-center w-9 h-9 rounded-full bg-accent text-paper font-display font-bold text-lg leading-none">语</span>
      {!compact && (
        <span className="leading-tight">
          <span className="block font-display font-bold text-lg tracking-wide">语界</span>
          <span className="block text-[10px] tracking-[0.22em] text-ink-faint uppercase">Linguaverse</span>
        </span>
      )}
    </span>
  );
}

export function Avatar({ name, hue = 24, size = 40 }) {
  const char = (name || '?').slice(0, 1);
  return (
    <span
      className="grid place-items-center rounded-full font-semibold text-white shrink-0"
      style={{ width: size, height: size, background: `linear-gradient(135deg, hsl(${hue} 55% 48%), hsl(${(hue + 40) % 360} 55% 38%))`, fontSize: size * 0.42 }}
    >
      {char}
    </span>
  );
}

export function LevelPill({ level, active = false }) {
  return (
    <span className={`inline-flex items-center justify-center rounded-md font-display font-bold tracking-wide px-1.5 py-0.5 text-[13px] border ${active ? 'bg-accent text-white border-accent' : 'bg-cream text-ink-soft border-line'}`}>
      {level}
    </span>
  );
}

export function LangTag({ tag }) {
  if (tag === 'all') return <span className="text-[11px] px-2 py-0.5 rounded-full bg-cream text-ink-soft border border-line">综合</span>;
  const label = LANG_NAMES[tag];
  return <span className="text-[11px] px-2 py-0.5 rounded-full bg-accent-soft text-accent-deep border border-accent/20">{label}</span>;
}

/** 环形进度 */
export function Ring({ value = 0, size = 88, stroke = 8, color = '#c9401a', track = '#eee7d8', children }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div className="relative inline-grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <motion.circle
          cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c - (pct / 100) * c }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">{children}</div>
    </div>
  );
}

export function Bar({ value = 0, color = '#c9401a', className = '' }) {
  return (
    <div className={`h-1.5 rounded-full bg-cream overflow-hidden ${className}`}>
      <motion.div
        className="h-full rounded-full"
        style={{ background: color }}
        initial={{ width: 0 }}
        animate={{ width: `${Math.max(0, Math.min(100, value))}%` }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      />
    </div>
  );
}

export function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-3 text-ink-faint">
      <span className="h-px w-8 bg-line" />
      <span className="text-xs font-semibold tracking-[0.3em] uppercase">{children}</span>
    </div>
  );
}
