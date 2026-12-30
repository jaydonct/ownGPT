export const languages = [['en', 'English'], ['id', 'Bahasa Indonesia'], ['zh', '中文'], ['es', 'Español'], ['ar', 'العربية (not recommended)'], ['hi', 'हिन्दी'], ['ja', '日本語']];
const KEY = 'owngpt-language';
export const language = (() => { try { const saved = localStorage.getItem(KEY); return languages.some(([code]) => code === saved) ? saved! : 'en'; } catch { return 'en'; } })();
export function setLanguage(code: string) {
  try { localStorage.setItem(KEY, code); } catch { /* private mode */ }
  location.reload();
}
