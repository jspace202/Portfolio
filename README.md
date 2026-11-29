# Jaden Patel’s portfolio

A one-page software engineering portfolio built with Astro.

## Local development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Run `npm run build` to generate the static site in `dist/`, then run `npm run preview` to inspect that build.

## Edit the portfolio

Update the introduction, projects, experience, and public profile links in `src/content/portfolio.ts`. The home page is in `src/pages/index.astro` and the styles are in `src/styles/global.css`.

## Deploy to Vercel

1. Create a Vercel preview from the working branch using the repository root and the Astro framework preset. The Vercel CLI uses the preview environment by default.
2. After the preview is approved, connect `jspace202/Portfolio` to the same Vercel project and set the production branch to `main`.
3. Merge the reviewed changes and verify the deployment at the project’s generated `vercel.app` URL. Vercel builds with `npm run build` and serves `dist/`.
