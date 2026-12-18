# Portfolio

One-page freelance portfolio. React + Vite, deployed to GitHub Pages.

## Run it

```bash
npm install
npm run dev      # local preview at http://localhost:5173
npm test         # tests
npm run build    # production build in dist/
```

All text lives in `src/content.ts`. Colors are the variables at the top of `src/styles.css`.

`docs/` (design notes) stays on this computer only and is not committed, because it mentions private project details.

## Still to fill in (search for `TODO`)

- `profile.freelance` in `src/content.ts`: your Fiverr / Upwork / Contra profile link
- The Unity game: name, summary, highlight, and screenshots in `src/assets/`

Anything still containing `TODO` is hidden on the live site automatically, so you can publish before these are done.

## Deploy (first time)

1. On GitHub, create a public repo named exactly `xuannze.github.io` under the XuannZe account.
2. In the repo: Settings → Pages → Source: **GitHub Actions**.
3. Push:
   ```bash
   git remote add origin https://github.com/XuannZe/xuannze.github.io.git
   git push -u origin main
   ```
4. The workflow in `.github/workflows/deploy.yml` tests, builds and publishes. The site appears at https://xuannze.github.io.

## Screenshots

`scripts/prepare_images.py` crops and compresses the FleX screenshots:

```bash
python scripts/prepare_images.py "<screenshots folder>" src/assets
```
