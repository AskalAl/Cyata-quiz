Cyata Quiz
=========

Interactive, offline-capable quiz (React + TypeScript + Vite) for kiosk use.

Local Development
-----------------

```bash
npm install
npm run dev
```

Build
-----

```bash
npm run build
npm run preview
```

Deploy to GitHub Pages
----------------------

Repo: `AskalAl/Cyata-quiz`

Vite base path is set to `/Cyata-quiz/` in `vite.config.ts`.
Service worker registers using `import.meta.env.BASE_URL`.

1. Install dependencies (includes gh-pages):
   ```bash
   npm install
   ```
2. Deploy (builds then publishes `dist/` to `gh-pages` branch):
   ```bash
   npm run deploy
   ```
3. In GitHub → Settings → Pages:
   - Source: `gh-pages`
   - Folder: `/`

After 1–2 minutes, site should be live:

- https://AskalAl.github.io/Cyata-quiz/

To redeploy later:
```bash
npm run deploy
```

Assets (video `public/bg.mp4` and logo `public/logo.svg`) resolve via the configured base and should autoplay/appear correctly on GitHub Pages.
