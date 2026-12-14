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

## Communications

Talks and posters are published as releases of this repository. `communications.json` lists the
release tags; `scripts/communications.py` downloads each release's assets into
`public/communications/<tag>/` and writes the pages under `src/content/docs/communications/`
(both generated and ignored by git). `npm run dev` and `npm run build` run the script first, so a
missing release or asset fails the build.

To add a communication, create its release from the private `spokes3d/communications` repository
(`make release`), add the tag to `communications.json`, and push. To remove one, delete the
release and its tag. When you update an existing release, re-run the deploy with
`gh workflow run deploy.yml`.

## Deployment

`.github/workflows/deploy.yml` builds the site and deploys it to GitHub Pages on every push to
`main`. In the repository settings, Pages → Source must be set to **GitHub Actions**.
