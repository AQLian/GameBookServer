import { TTS_LANG } from './constants.js';

/** 语音合成（TTS）朗读文本，返回是否成功 */
export function speak(text, lang, rate = 0.95) {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return resolve(false);
    const u = new SpeechSynthesisUtterance(text);
    u.lang = TTS_LANG[lang] || 'en-US';
    u.rate = rate;
    const pick = () => {
      const voices = window.speechSynthesis.getVoices();
      const exact = voices.find((v) => v.lang.replace('_', '-') === u.lang);
      const loose = voices.find((v) => v.lang.toLowerCase().startsWith(lang));
      if (exact) u.voice = exact;
      else if (loose) u.voice = loose;
    };
    pick();
    // 部分浏览器需要等 voices 加载
    if (!u.voice && window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.addEventListener('voiceschanged', pick, { once: true });
    }
    u.onend = () => resolve(true);
    u.onerror = () => resolve(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
    // 兜底：3.5 秒后强制认为结束（无音色时静默失败）
    setTimeout(() => resolve(true), 3500);
  });
}

export const recognitionSupported = () =>
  typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);

/** 语音识别一次，返回 Promise<{transcript, ok}> */
export function listenOnce(lang) {
  return new Promise((resolve) => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return resolve({ transcript: '', ok: false });
    const rec = new SR();
    rec.lang = TTS_LANG[lang] || 'en-US';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    let settled = false;
    const done = (result) => { if (!settled) { settled = true; resolve(result); } };
    rec.onresult = (e) => done({ transcript: e.results[0][0].transcript, ok: true });
    rec.onerror = () => done({ transcript: '', ok: false });
    rec.onend = () => done({ transcript: '', ok: false });
    try { rec.start(); } catch { done({ transcript: '', ok: false }); }
    setTimeout(() => done({ transcript: '', ok: false }), 12000);
  });
}

/** 归一化编辑距离相似度 0-100 */
export function similarity(a, b) {
  const norm = (s) => s.toLowerCase().replace(/[\s.,!?、。！？"'「」〜~]/g, '').replace(/l/g, 'l');
  const s1 = norm(a);
  const s2 = norm(b);
  if (!s1 || !s2) return 0;
  const m = s1.length, n = s2.length;
  const dp = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (s1[i - 1] === s2[j - 1] ? 0 : 1),
      );
    }
  }
  return Math.round((1 - dp[m][n] / Math.max(m, n)) * 100);
}
