# spokes3d.github.io

The website of SPOKES3D (Simulations of Plasma spOKEs and inStabilities in 3D), built with [Astro](https://astro.build),
[Starlight](https://starlight.astro.build) and the shared max-models theme
[starlight-theme](https://github.com/max-models/starlight-theme), served at https://spokes3d.github.io.

`astro.config.mjs` uses the theme's `defineDocs` with the owner `spokes3d` and the base path set to
`/` (an organisation site is served at the root, not under `/<repo>/`). To update the theme, bump
the tag: `npm install github:max-models/starlight-theme#vX.Y.Z`.

## Running locally

Requires Node.js 22.12 or newer.

```sh
npm install
DOCS_VALIDATE_LINKS=false npm run dev   # http://localhost:4321, without the link check
npm run build    # static site in dist/, with the link check
npm run preview  # serve dist/
```

## Content

All pages are Markdown/MDX files in `src/content/docs/`; the path of a file is its URL.

| Path | Page |
|---|---|
| `index.mdx` | The project: aims, the latest gallery studies, open science, host and funding |
| `news.md` | Dated news, newest first: add an entry at the top |
| `background/` | What a spoke is, and the anatomy of a magnetron |
| `code.mdx` | SAPIC, its verification and the verification studies of the gallery |
| `publications.md` | Papers, talks and posters, data and software |

The gallery cards (home page, Code) come from `src/data/gallery.json`, written by
`npm run gallery` (`scripts/gallery.mjs`) from the public studies of
[spokes3d/gallery](https://github.com/spokes3d/gallery) and their front figures on the deployed
gallery. The deploy workflow runs it before every build and daily, so new public studies appear
without editing this site; the figures load from the gallery site, so they show only when
deployed. Behind a proxy, run it with `NODE_USE_ENV_PROXY=1`.

The site is about the project. Results are studies in the
[gallery](https://spokes3d.github.io/gallery/); paper notes and reading lists are kept elsewhere.

## Deployment

`.github/workflows/deploy.yml` builds the site and deploys it to GitHub Pages on every push to
`main`. In the repository settings, Pages → Source must be set to **GitHub Actions**.
