# Leon AI Toolbox

A personal site for publishing small AI-assisted tools, workflow experiments, and creative work.

## What is included

- A portfolio-style homepage
- A first public tool page: `Media Converter`
- Safe public positioning for GitHub + Vercel deployment

## Local development

Run the app locally:

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## GitHub setup

If this project is not already a Git repository, run:

```bash
git init
git add .
git commit -m "Build first version of Leon AI Toolbox"
git branch -M main
```

Create a new GitHub repository, then connect it:

```bash
git remote add origin https://github.com/YOUR_USERNAME/leon-ai-toolbox.git
git push -u origin main
```

## Deploy to Vercel

1. Sign in to [Vercel](https://vercel.com/).
2. Click `Add New...` then `Project`.
3. Import your `leon-ai-toolbox` GitHub repository.
4. Confirm the framework is detected as `Next.js`.
5. Click `Deploy`.

After that, every new `git push` to `main` will trigger an automatic deployment.

## Notes

- This public site is intentionally positioned around owned or permission-based media files.
- If you want heavier local-only conversion workflows later, build them as a private tool or a separate backend service.
