const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { buildSync } = require('esbuild');

function loadDictionary() {
  const result = buildSync({
    entryPoints: [path.join(__dirname, '../src/i18n/dictionary.ts')],
    bundle: true, write: false, format: 'cjs', platform: 'node',
  });
  const module_ = { exports: {} };
  new Function('module', 'exports', result.outputFiles[0].text)(module_, module_.exports);
  return module_.exports.dictionary;
}

test('every dictionary entry has en/zh/es/ar/hi/ja and matching placeholders', () => {
  const dictionary = loadDictionary();
  const entries = Object.entries(dictionary);
  assert.ok(entries.length > 900, `expected a full UI sweep, got ${entries.length} entries`);
  for (const [key, values] of entries) {
    assert.equal(values.length, 6, `${key}: expected 6 translations`);
    const placeholders = (key.match(/\{\}/g) || []).length;
    for (const value of values) {
      assert.ok(value.trim(), `${key}: empty translation`);
      assert.equal((value.match(/\{\}/g) || []).length, placeholders, `${key} -> ${value}: placeholder count`);
    }
  }
});

test('settings subpages and report-a-bug strings are covered', () => {
  const dictionary = loadDictionary();
  for (const key of ['Bahasa', 'Laporkan bug', 'Layanan dikte', 'Kontrol data lokal', 'Hapus memori {}', '@Hapus {}', 'Memeriksa…', 'Kustom']) {
    assert.ok(dictionary[key], `missing dictionary entry: ${key}`);
  }
  assert.equal(dictionary['Bahasa'][0], 'Language');
  assert.equal(dictionary['Laporkan bug'][0], 'Report a bug');
});

test('report a bug emails jaydon@ah.lat, never Telegram', () => {
  const actions = fs.readFileSync(path.join(__dirname, '../src/mobile/deviceActions.ts'), 'utf8');
  const settings = fs.readFileSync(path.join(__dirname, '../src/mobile/MobileSettings.tsx'), 'utf8');
  assert.match(actions, /mailto:jaydon@ah\.lat/);
  assert.doesNotMatch(actions + settings, /t\.me|gaasssiikkkkk|Telegram/);
});

test('language picker is a settings row above Appearance, not injected into settings', () => {
  const i18n = fs.readFileSync(path.join(__dirname, '../src/i18n/index.ts'), 'utf8');
  assert.doesNotMatch(i18n, /m-settings-body|d-settings-content/);
  const mobile = fs.readFileSync(path.join(__dirname, '../src/mobile/MobileSettings.tsx'), 'utf8');
  assert.ok(mobile.indexOf('<LanguageSelect/>') < mobile.indexOf('title="Tampilan"'), 'mobile language row must sit above Appearance');
  const desktop = fs.readFileSync(path.join(__dirname, '../src/desktop/SettingsPage.tsx'), 'utf8');
  const appearance = desktop.slice(desktop.indexOf("tab === 'Appearance'"));
  assert.ok(appearance.indexOf('<LanguageSelect/>') < appearance.indexOf('title="Mode"'), 'desktop language row must be first in Appearance');
});
