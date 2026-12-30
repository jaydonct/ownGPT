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

- English is the default. The language picker (onboarding, and in Settings above Appearance) offers Indonesian, Chinese, Spanish, Arabic (not recommended), Hindi and Japanese. Interface text is translated across the app, including Settings subpages.
- In the web build, API keys are kept for the browser session only.
- Bug reports: use "Report a bug" in Settings, or email jaydon@ah.lat.
