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

1. Use the repository root and the Astro framework preset. On a new project, verify how Vercel handles the first deployment before uploading the site. Vercel can assign the first deployment to Production. On the initialized project, use `vercel deploy --environment=preview` from the working branch and verify that the deployment is labeled Preview.
2. After the preview is approved, connect `jspace202/Portfolio` to the same Vercel project and set the production branch to `main`.
3. Merge the reviewed changes and verify the deployment at the project’s generated `vercel.app` URL. Vercel builds with `npm run build` and serves `dist/`.
