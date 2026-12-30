import { dictionary } from './dictionary';
import { language, languages, setLanguage } from './language';

// Translates fixed interface text in the DOM. Text missing from the dictionary stays as written.
const order = ['en', 'zh', 'es', 'ar', 'hi', 'ja'];
// Never rewrite what the user or the model wrote.
const SKIP = 'script,style,textarea,pre,code,[contenteditable],[class*="message"],[class*="markdown"],[class*="bubble"],.own-language';
const done = new WeakMap<Node, string>();
// Dictionary keys may contain {} placeholders for interpolated values, e.g.
// 'Hapus memori {}' -> 'Delete memory {}'. Captured values (a number, a chat
// title, ...) are carried over unchanged. A key starting with @ only matches
// attributes (aria-label/title/placeholder), never visible text, so generic
// patterns like '@Hapus {}' cannot rewrite a user's own chat title.
const patterns = Object.keys(dictionary).filter(key => key.includes('{}')).map(key => {
  const escape = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const source = key.startsWith('@') ? key.slice(1) : key;
  return { key, attributeOnly: key.startsWith('@'), regex: new RegExp('^' + source.split('{}').map(escape).join('(.+?)') + '$') };
});

function translate(value: string, attribute = false): string {
  if (language === 'id') return value;
  const key = value.trim();
  const entry = Object.prototype.hasOwnProperty.call(dictionary, key) ? dictionary[key] : undefined;
  if (entry) return value.replace(key, entry[order.indexOf(language)] ?? entry[0]);
  for (const pattern of patterns) {
    if (pattern.attributeOnly && !attribute) continue;
    const match = key.match(pattern.regex);
    if (!match) continue;
    let translated = dictionary[pattern.key][order.indexOf(language)] ?? dictionary[pattern.key][0];
    for (const captured of match.slice(1)) translated = translated.replace('{}', captured);
    return value.replace(key, translated);
  }
  return value;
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
    if (value && translate(value, true) !== value) root.setAttribute(name, translate(value, true));
  }
  root.childNodes.forEach(apply);
}
// Onboarding keeps its picker next to the wordmark, exactly as before. In
// Settings the picker is a normal row above Appearance (see LanguageSelect),
// so nothing is injected there anymore.
function addPicker() {
  const host = document.querySelector('.d-auth-wordmark');
  if (!host || document.querySelector('.own-language')) return;
  const select = document.createElement('select');
  select.className = 'own-language'; select.setAttribute('aria-label', 'Language');
  select.style.cssText = 'margin:8px 0 8px 12px;padding:6px 10px;border-radius:10px;font-size:14px;background:#2a2a2a;color:#fff;border:1px solid #555;max-width:180px';
  for (const [code, label] of languages) select.add(new Option(label, code, false, code === language));
  select.onchange = () => setLanguage(select.value);
  host.appendChild(select);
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
