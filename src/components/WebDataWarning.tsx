import { useState } from 'react';

// Web/PWA only: chats and settings live in this browser's storage and can be
// lost when browser data is cleared. Native (Tauri) builds store data in the
// app itself, so they never show this warning.
const DISMISS_KEY = 'owngpt-web-data-warning-dismissed';

const isWeb = () => typeof window !== 'undefined' && !('__TAURI_INTERNALS__' in window);

// Permanent copy for Settings (above "My ownGPT"): no dismiss button, so it
// stays visible even for people who instantly close the floating banner.
export function WebDataNotice() {
  if (!isWeb()) return null;
  return (
    <section className="m-setting-group">
      <div className="m-setting-card">
        <div className="own-web-notice" role="note">
          <p>Chat &amp; pengaturan di versi web hanya tersimpan di browser ini dan bisa hilang jika data browser dibersihkan. Untuk data yang lebih aman, pakai aplikasi native atau export backup.</p>
          <a href="https://github.com/jaydonct/ownGPT/releases" target="_blank" rel="noreferrer">Unduh aplikasi</a>
        </div>
      </div>
    </section>
  );
}

export function WebDataWarning() {
  const isWeb = typeof window !== 'undefined' && !('__TAURI_INTERNALS__' in window);
  const [dismissed, setDismissed] = useState(() => {
    try { return localStorage.getItem(DISMISS_KEY) === 'true'; } catch { return false; }
  });
  if (!isWeb || dismissed) return null;
  const dismiss = () => {
    setDismissed(true);
    try { localStorage.setItem(DISMISS_KEY, 'true'); } catch { /* Storage may be unavailable. */ }
  };
  return (
    <div className="own-web-warning" role="note">
      <p>Chat &amp; pengaturan di versi web hanya tersimpan di browser ini dan bisa hilang jika data browser dibersihkan. Untuk data yang lebih aman, pakai aplikasi native atau export backup.</p>
      <div className="own-web-warning-actions">
        <a href="https://github.com/jaydonct/ownGPT/releases" target="_blank" rel="noreferrer">Unduh aplikasi</a>
        <button type="button" onClick={dismiss} aria-label="Tutup">×</button>
      </div>
    </div>
  );
}
