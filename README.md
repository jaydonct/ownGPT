<div align="center">
  <img src="public/app-icon.svg" alt="ownGPT logo" width="120" height="120" />
  <h1>ownGPT</h1>
  <p><strong>Satu client AI. Key kamu sendiri, provider pilihanmu sendiri.</strong></p>
</div>

**ownGPT** adalah aplikasi chat AI BYOK (*bring your own key*) dengan antarmuka
semirip mungkin dengan ChatGPT: sidebar riwayat, composer pill, streaming,
markdown, dan pengaturan lengkap — tapi kamu yang memilih provider, model, dan
API key-nya. Tidak ada akun, tidak ada langganan, tidak ada server perantara:
permintaan berjalan langsung dari perangkatmu ke provider yang kamu pilih, dan
riwayat serta key tersimpan lokal di perangkat.

## Fitur

- **BYOK penuh** — endpoint kompatibel OpenAI apa pun: OpenAI, OpenRouter,
  DeepSeek, Groq, xAI, Mistral, Ollama lokal, atau gateway custom. Tes koneksi
  dan ambil daftar model langsung dari endpoint, atau ketik model ID manual.
- **UI 1:1 ChatGPT** — sidebar geser, pill model, temporary chat, saran di
  layar kosong, settings berkelompok, mode terang/gelap, warna aksen bisa
  diganti (default biru).
- **Chat lengkap** — streaming, reasoning, markdown + tabel + kode + matematika,
  lampiran gambar/teks, edit & regenerate, pin/arsip/cari, ekspor/impor.
- **Lokal & privat** — profil, riwayat, dan key hanya di perangkat. Tidak ada
  sinkronisasi cloud, akun, kuota, atau billing bawaan.

## Unduh

Build tersedia di halaman [Releases](../../releases):

| Platform | Format | Catatan |
| --- | --- | --- |
| iOS | `.ipa` | Unsigned, untuk sideload (AltStore/SideStore/dll.) |
| Windows | `.exe` | Installer NSIS |
| macOS | `.dmg` / `.app` | Unsigned; klik kanan → Open saat pertama kali |

## Pengembangan

```bash
npm ci
npm run dev          # web preview
npm test             # 172 pengujian
npm run tauri dev    # desktop (Tauri 2)
```

Build rilis dibuat otomatis oleh GitHub Actions (`.github/workflows/release.yml`)
untuk Windows, macOS, dan iOS.

## Kredit

ownGPT berbasis [SuperGPT](https://github.com/gabrieelibrahim/SuperGPT) karya
Gabriel Ibrahim, digunakan dan dimodifikasi dengan izin langsung dari pemiliknya.
Ikon antarmuka sebagian menggunakan
[OpenAI Apps SDK UI](https://github.com/openai/apps-sdk-ui); atribusi ada di
`src/components/openai-icons/`.

ownGPT bukan aplikasi resmi OpenAI dan tidak menyertakan akun, langganan, atau
kredit API.

## Lisensi

[MIT](LICENSE) — bebas pakai, ubah, dan distribusi, termasuk komersial. Nggak perlu minta izin dulu.
