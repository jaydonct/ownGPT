import { dictionary } from './dictionary';

// Translates fixed interface text in the DOM. Text missing from the dictionary stays as written.
const languages = [['en', 'English'], ['id', 'Bahasa Indonesia'], ['zh', '中文'], ['es', 'Español'], ['ar', 'العربية (not recommended)'], ['hi', 'हिन्दी'], ['ja', '日本語']];
const order = ['en', 'zh', 'es', 'ar', 'hi', 'ja'];
const KEY = 'owngpt-language';
const language = (() => { try { const saved = localStorage.getItem(KEY); return languages.some(([code]) => code === saved) ? saved! : 'en'; } catch { return 'en'; } })();
// Never rewrite what the user or the model wrote.
const SKIP = 'script,style,textarea,pre,code,[contenteditable],[class*="message"],[class*="markdown"],[class*="bubble"],.own-language';
const done = new WeakMap<Node, string>();

function translate(value: string): string {
  const key = value.trim(), entry = Object.prototype.hasOwnProperty.call(dictionary, key) ? dictionary[key] : undefined;
  return entry && language !== 'id' ? value.replace(key, entry[order.indexOf(language)] ?? entry[0]) : value;
}
function apply(root: Node) {
  if (root.nodeType === Node.TEXT_NODE) {
    if (root.parentElement?.closest(SKIP) || done.get(root) === root.nodeValue) return;
    const next = translate(root.nodeValue || '');
    if (next !== root.nodeValue) { done.set(root, next); root.nodeValue = next; }
    return;
  }
  if (!(root instanceof Element)) return;
  for (const name of ['placeholder', 'aria-label', 'title']) {
    const value = root.getAttribute(name);
    if (value && translate(value) !== value) root.setAttribute(name, translate(value));
  }
  root.childNodes.forEach(apply);
}
function addPicker() {
  const host = document.querySelector('.d-auth-wordmark, .m-settings-body, .d-settings-content');
  if (!host || document.querySelector('.own-language')) return;
  const select = document.createElement('select');
  select.className = 'own-language'; select.setAttribute('aria-label', 'Language');
  select.style.cssText = 'margin:8px 0 8px 12px;padding:6px 10px;border-radius:10px;font-size:14px;background:#2a2a2a;color:#fff;border:1px solid #555;max-width:180px';
  for (const [code, label] of languages) select.add(new Option(label, code, false, code === language));
  select.onchange = () => { try { localStorage.setItem(KEY, select.value); } catch { /* private mode */ } location.reload(); };
  if (host.matches(".d-auth-wordmark")) host.appendChild(select); else host.prepend(select);
}

document.documentElement.lang = language;
document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
new MutationObserver(records => {
  for (const record of records) {
    if (record.type === 'childList') record.addedNodes.forEach(apply); else apply(record.target);
  }
  addPicker();
}).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['placeholder', 'aria-label', 'title'] });
apply(document.body); addPicker();
