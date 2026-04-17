# Pro Athletes IL — Deployment Guide

Elite Soccer Performance Platform — ready for static hosting.

---

## Project Layout

```
pro-athletes-il-deploy/
├── dist/                   ← ✅ READY TO DEPLOY — upload this folder
│   └── index.html          ←   Complete app, no build step needed
│
├── src/                    ← Source files (for local dev / Vite builds)
│   ├── ProAthletesIL.jsx   ←   Main React app
│   └── main.jsx            ←   React DOM entry point
│
├── index.html              ← Vite HTML entry (for npm run dev)
├── vite.config.js          ← Vite configuration
├── package.json            ← npm dependencies
├── netlify.toml            ← Netlify auto-deploy config
├── vercel.json             ← Vercel auto-deploy config
└── .github/workflows/      ← GitHub Pages CI/CD workflow
    └── deploy.yml
```

---

## Option 1 — Upload `dist/` directly (no build needed)

`dist/index.html` is a complete, self-contained file. It loads all libraries
(React, recharts, lucide-react) from public CDNs and transforms JSX in the
browser via Babel Standalone. **Just upload the `dist/` folder to any host.**

### Netlify Drop (fastest, free)
1. Go to [netlify.com/drop](https://app.netlify.com/drop)
2. Drag and drop the `dist/` folder
3. Done — you get a live URL instantly

### GitHub Pages (manual)
1. Push the `dist/` folder contents to the `gh-pages` branch
2. In your repo → Settings → Pages → Source: `gh-pages` branch, `/(root)`
3. Your site is live at `https://<your-username>.github.io/<repo-name>/`

### Any web host (cPanel, FTP, S3, etc.)
- Upload the contents of `dist/` to your `public_html` / `www` / bucket root
- No server-side configuration needed — it's just one HTML file

---

## Option 2 — Deploy from source with Vite (recommended for production)

Produces a minified, optimised build split across multiple cached chunks.

### Requirements
- Node.js ≥ 18
- npm ≥ 9

### Steps

```bash
# 1. Install dependencies
npm install

# 2. Start local dev server (hot reload on http://localhost:5173)
npm run dev

# 3. Build for production → outputs to dist/
npm run build

# 4. Preview the production build locally
npm run preview
```

After `npm run build`, upload the generated `dist/` folder to your host.

---

## Option 3 — Deploy via Git (auto-deploy on push)

### Netlify
1. Push this folder to a GitHub / GitLab / Bitbucket repo
2. Go to [app.netlify.com](https://app.netlify.com) → Add new site → Import from Git
3. Build command: `npm install && npm run build`
4. Publish directory: `dist`
5. Netlify will auto-deploy every time you push

`netlify.toml` is already configured — Netlify picks it up automatically.

### Vercel
1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → Add New Project → Import repo
3. Framework preset: **Vite**
4. Vercel reads `vercel.json` automatically — no configuration needed

### GitHub Pages (CI/CD)
1. Push this folder to a GitHub repo
2. In Settings → Pages → Source: select **GitHub Actions**
3. The workflow in `.github/workflows/deploy.yml` runs automatically on every push to `main`

---

## Demo Accounts

The app runs with localStorage — no server needed. Two demo accounts are
seeded automatically on first load:

| Role    | Email              | Password    |
|---------|--------------------|-------------|
| Coach   | coach@demo.com     | coach123    |
| Athlete | athlete@demo.com   | athlete123  |

---

## Connecting a Real Backend

The frontend ships with a full localStorage mock. To connect the Express/PostgreSQL
backend (in the `pro-athletes-il/` folder):

1. Start the backend server (see `pro-athletes-il/README.md`)
2. In `src/ProAthletesIL.jsx`, replace the mock API layer with fetch calls to `http://localhost:3001/api`
3. Rebuild with `npm run build`

---

## Browser Support

| Browser | Minimum version |
|---------|----------------|
| Chrome  | 80+ |
| Firefox | 78+ |
| Safari  | 14+ |
| Edge    | 80+ |

Mobile: iOS Safari 14+, Chrome for Android 80+
