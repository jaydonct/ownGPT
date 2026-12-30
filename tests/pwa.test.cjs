const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
function sourceFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(full);
    return /\.(ts|tsx)$/.test(entry.name) ? [full] : [];
  });
}

test('public assets are base-aware, never root-absolute', () => {
  const offenders = [];
  for (const file of sourceFiles(path.join(root, 'src'))) {
    const text = fs.readFileSync(file, 'utf8');
    if (/(?:src|href)=["']\/(?:supergpt-logo|reference-images|personal-|attachment-icons|plugins-symbol|plugin-icons|third-party)/.test(text)
      || /["']\/plugin-icons\//.test(text)
      || /new URL\(["']\/oauth-callback/.test(text)) offenders.push(path.relative(root, file));
  }
  assert.deepEqual(offenders, []);
  const helper = fs.readFileSync(path.join(root, 'src/lib/publicAsset.ts'), 'utf8');
  assert.match(helper, /import\.meta\.env\.BASE_URL/);
});

test('manifest is relative and installable from a subpath', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'public/manifest.webmanifest'), 'utf8'));
  assert.equal(manifest.name, 'ownGPT');
  assert.equal(manifest.short_name, 'ownGPT');
  assert.equal(manifest.display, 'standalone');
  for (const key of ['id', 'start_url', 'scope']) assert.ok(!manifest[key].startsWith('/'), `${key} must be relative`);
  assert.match(manifest.start_url, /\?mobile=1$/);
  for (const icon of manifest.icons) assert.ok(!icon.src.startsWith('/'), 'icon src must be relative');
  assert.ok(manifest.icons.some(icon => icon.type === 'image/png' && icon.sizes === '512x512'));
});

test('oauth callback and service worker stay inside the app scope', () => {
  const callback = fs.readFileSync(path.join(root, 'public/oauth-callback.html'), 'utf8');
  assert.match(callback, /src="oauth-callback\.js"/);
  const sw = fs.readFileSync(path.join(root, 'public/sw.js'), 'utf8');
  assert.match(sw, /request\.method !== 'GET'/);
  assert.match(sw, /url\.origin !== self\.location\.origin/);
  const main = fs.readFileSync(path.join(root, 'src/main.tsx'), 'utf8');
  assert.match(main, /__TAURI_INTERNALS__/);
  assert.match(main, /BASE_URL \+ 'sw\.js'/);
});
