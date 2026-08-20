// 平台常量
export const LANGS = [
  { code: 'en', name: '英语', native: 'English', flag: 'EN' },
  { code: 'ja', name: '日语', native: '日本語', flag: 'JA' },
  { code: 'ko', name: '韩语', native: '한국어', flag: 'KO' },
];

export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];

export const LEVEL_DESC = {
  A1: '入门 · 生存表达',
  A2: '基础 · 日常场景',
  B1: '进阶 · 观点表达',
  B2: '高阶 · 深度论述',
  C1: '精通 · 母语质感',
};

export const MODULES = {
  vocabulary: { name: '单词记忆', icon: 'Layers', color: 'accent', desc: '间隔重复算法，科学对抗遗忘曲线' },
  grammar: { name: '语法练习', icon: 'Puzzle', color: 'gold', desc: '即学即练，每题附语法点精讲' },
  listening: { name: '听力训练', icon: 'Headphones', color: 'tea', desc: '真人语音情景对话，磨出语感' },
  speaking: { name: '口语跟读', icon: 'Mic', color: 'accent-deep', desc: 'AI 语音评测，开口才有 feedback' },
};

export const MODULE_NAMES = { vocabulary: '单词记忆', grammar: '语法练习', listening: '听力训练', speaking: '口语跟读' };

export const LANG_NAMES = { en: '英语', ja: '日语', ko: '韩语' };

export const TTS_LANG = { en: 'en-US', ja: 'ja-JP', ko: 'ko-KR' };



export function timeAgo(str) {
  const diff = Date.now() - new Date(str.includes('T') ? str : str.replace(' ', 'T') + 'Z').getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return '刚刚';
  if (m < 60) return `${m} 分钟前`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} 小时前`;
  const d = Math.floor(h / 24);
  if (d < 30) return `${d} 天前`;
  return str.slice(0, 10);
}
