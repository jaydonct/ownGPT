# ownGPT

A bring-your-own-key (BYOK) AI chat client. Connect any OpenAI-compatible endpoint with your own API key.

ownGPT is a modified version of [SuperGPT](https://github.com/gabrieelibrahim/SuperGPT) by gabrieelibrahim, changed with the owner's permission.

## Run

```sh
npm ci
npm run dev      # development
npm run build    # production build in dist/
npm test
```

## Notes

- English is the default. A language picker (onboarding and settings) offers Indonesian, Chinese, Spanish, Arabic (not recommended), Hindi and Japanese. Only the main screens are translated so far; other text is still in Indonesian.
- In the web build, API keys are kept for the browser session only.
