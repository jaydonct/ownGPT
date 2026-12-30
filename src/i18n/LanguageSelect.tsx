import { language, languages, setLanguage } from './language';

/**
 * Language picker rendered as a normal Settings row control. It carries no
 * styling of its own: the existing settings-row select styles apply, exactly
 * like every other select in Settings. The own-language class only marks it
 * so the DOM translator never rewrites the native language names.
 */
export function LanguageSelect() {
  return <select className="own-language" aria-label="Language" value={language} onChange={event => setLanguage(event.target.value)}>
    {languages.map(([code, label]) => <option key={code} value={code}>{label}</option>)}
  </select>;
}
