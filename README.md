<p align="center">
  <img src="public/supergpt-logo.png" alt="ownGPT logo" width="128" />
</p>

<h1 align="center">ownGPT</h1>

<p align="center">
  A bring-your-own-key (BYOK) AI chat client — your endpoint, your API key, your data stays on your device.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT license" />
  <img src="https://img.shields.io/badge/version-0.3.0-blue.svg" alt="Version 0.3.0" />
  <img src="https://img.shields.io/badge/platforms-Web%20%7C%20Windows%20%7C%20macOS%20%7C%20iOS%20%7C%20Android-lightgrey.svg" alt="Web, Windows, macOS, iOS and Android" />
</p>

<p align="center">
  <strong><a href="https://jaydonct.github.io/ownGPT/">Try the web app</a></strong>
  ·
  <a href="https://github.com/jaydonct/ownGPT/releases">Download</a>
  ·
  <a href="mailto:jaydon@ah.lat">Report a bug</a>
</p>

## Features

- **Bring your own key** — connect any OpenAI-compatible endpoint (base URL + API key), fetch its model list or type model names yourself, and chat with streaming replies.
- **No sign-in, no sync** — there is no ownGPT account. Your profile, settings, and chat history live in local storage on the device or browser you use.
- **Web app, no install needed** — open the web app and add it to your home screen; it runs standalone like an installed app, which is handy when phone storage is tight.
- **Mobile and desktop layouts** — a phone-first interface on small screens and a full desktop layout with sidebar, projects, and settings pages on larger ones.
- **Make it yours** — light/dark/system appearance and a customizable accent color.
- **Languages** — English by default, with Indonesian, Chinese, Spanish, Arabic (not recommended), Hindi, and Japanese in the language picker (onboarding, and in Settings above Appearance).
- **More than plain chat** — file attachments, dictation and read-aloud voice, saved memories and custom instructions, and MCP plugin connections.

## Getting started

1. Open the [web app](https://jaydonct.github.io/ownGPT/), or grab a build from [Releases](https://github.com/jaydonct/ownGPT/releases).
2. Enter your name, then add your endpoint: paste the base URL (including `/v1` if your provider needs it) and your API key.
3. Pick a model and start chatting. On a phone, use your browser's "Add to Home Screen" to keep ownGPT one tap away.

### Web app notes

- In the web build, API keys are kept for the browser session only; your profile and chat history stay in that browser and do not sync to other devices.
- Some providers block requests coming from web pages (CORS). If an endpoint works in the native app but not in the browser, that is usually why.

## Development

```sh
npm ci
npm run dev      # development server
npm run build    # production build in dist/
npm test         # test suite
```

## Credit

ownGPT is a modified version of [SuperGPT](https://github.com/gabrieelibrahim/SuperGPT) by gabrieelibrahim, changed with the owner's permission.

## License

[MIT](LICENSE)
