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

The site is a single landing page, `src/content/docs/index.mdx`: a welcome to the project and a
note that figures, an explanation of magnetrons and results will appear later. Further pages are
Markdown/MDX files in `src/content/docs/`; the path of a file is its URL.

## Deployment

`.github/workflows/deploy.yml` builds the site and deploys it to GitHub Pages on every push to
`main`. In the repository settings, Pages → Source must be set to **GitHub Actions**.
