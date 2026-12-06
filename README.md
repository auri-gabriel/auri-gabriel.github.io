# Auri Gabriel — Personal Website

Personal website and software engineering portfolio for [Auri Gabriel](https://aurigabriel.com).

The site is a static [Astro](https://astro.build/) project with localized English and Portuguese routes:

- `/en/` — English
- `/pt/` — Português
- `/` — language preference redirect with accessible language links

## Development

Use Node.js 22 (see `.nvmrc`) and install dependencies with:

```sh
npm ci
```

Start the local development server:

```sh
npm run dev
```

Run validation and tests:

```sh
npm run check
npm test
```

Create and preview a production build:

```sh
npm run build
npm run preview
```

## Content

Verified bilingual content currently lives in `src/i18n/locales/` and is exposed to the static site through `src/data/content.ts`. Professional information and translations should be reviewed together so English and Portuguese remain consistent.

Inter Variable is self-hosted under `public/fonts/` and its SIL Open Font License is included beside the font.

## Deployment

GitHub Actions validates pull requests and deploys the static `dist/` output to GitHub Pages from `main`. The custom domain is preserved in `CNAME`. Deployment is intentionally not performed from feature branches.
