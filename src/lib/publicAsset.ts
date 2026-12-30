// Public-folder assets must follow Vite's base: "/" in the native/dev app,
// "/ownGPT/" on GitHub Pages. A hardcoded root path 404s in a subpath.
// The try/catch keeps non-Vite loaders (unit tests bundling to CJS, where
// import.meta.env is undefined) on the root base instead of throwing.
export const publicAsset = (path: string) => {
  try { return import.meta.env.BASE_URL + path.replace(/^\//, ''); }
  catch { return '/' + path.replace(/^\//, ''); }
};
