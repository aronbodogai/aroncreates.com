# aroncreates.com

Personal site. [Astro](https://astro.build) for the build, [TinaCMS](https://tina.io/)
for editing, Markdown in Git for storage, [Cloudflare Workers](https://workers.cloudflare.com/)
for hosting.

## How editing works

There is **no CMS backend and no admin page in production**. The Tina admin UI is
built and served only by the local dev server, on a machine that already has the
repo. Publishing is a `git push`.

```sh
pnpm install
pnpm dev
```

Then edit visually at <http://localhost:4321/admin/>. Saves write Markdown into
`src/content`. Commit and push, and Cloudflare Workers Builds deploys.

This is a deliberate trade: no hosted admin means nothing to authenticate, no
CMS vendor in the path, and no attack surface to lock down — at the cost of not
being able to edit from a device without the repo.

`pnpm build` runs `pnpm strip-admin` afterwards, which deletes `dist/admin`. If
you change the build command, keep that step, or the admin UI ships publicly.

## Content

| Path | What it is |
| --- | --- |
| `src/content/page` | Block-composed pages (`home`, `projects`, `about`) |
| `src/content/blog` | Blog posts, MDX |
| `src/content/config` | Site title, nav, footer links |

Collections are defined in `tina/collections`. Page blocks live in
`src/components/blocks` — each has a `.astro` renderer and a `.template.ts`
schema, and both must be registered for a block to appear in the editor.

### Adding a project

The projects page is one `projects` block in `src/content/page/projects.mdx`, so
it can be edited in Tina or by hand. Each project takes a 1280 × 800 WebP
screenshot in `public/images/projects`. These are shown at about a third of that
size, so crop to one readable detail instead of a whole page, and use the dark
theme where the project has one. Leave `source` empty
to hide that link.

## Seasonal logo

The logo changes in the header, the home hero, and the browser tab around these
holidays, then goes back to normal:

| Season | Logo | Shown |
| --- | --- | --- |
| `march15` | Cockade | 8 to 18 March |
| `easter` | Bunny ears and an egg | A week before Easter Sunday until the Wednesday after |
| `august20` | Holy Crown | 13 to 23 August |
| `october23` | 1956 flag with the hole | 16 to 26 October |
| `christmas` | Santa hat | 1 to 31 December |

When Easter is early enough to overlap with 15 March (next in 2035), the cockade
finishes its run first.

Nothing is scheduled. Pages ship every logo, and an inline script in
`src/components/BaseHead.astro` checks the visitor's own clock to pick one, so it
repeats every year without a deploy. It works out the date of Easter itself.
Without JavaScript the normal logo shows.

Each logo is drawn in two places that must match: `src/components/Logo.astro`
draws it on the page, where it follows the site theme, and `public/favicon.svg`
and `public/favicon-<season>.svg` are the tab icons. The inline version is used
wherever the CMS image is `/favicon.svg`. Any other image renders as a plain
`<img>` that never changes.

To add a season, add a date check in `BaseHead.astro`, a `@custom-variant` in
`src/styles/global.css`, the artwork in `Logo.astro`, and a tab icon.

## Deploying

Cloudflare Workers Builds deploys `main` on push. It needs:

- **Build command** `pnpm build`
- **Deploy command** `npx wrangler deploy`
- Nothing else. Workers injects no deploy-URL variable, so `astro.config.mjs`
  uses `https://aroncreates.com` as the canonical origin whenever `WORKERS_CI`
  is set. Set `SITE_URL` in the build environment only to override it (for
  example, a staging domain).

`wrangler.jsonc` serves `./dist` from the asset store and falls through to
`dist/_worker.js` for the one on-demand route (`/tina-island`, which backs
visual editing and is inert in production).

`astro.config.mjs` picks the Cloudflare adapter when `WORKERS_CI` is set and a
Node server otherwise, so a local `pnpm build && pnpm preview` still works.
Override with `DEPLOY_ADAPTER`.

## Notes

- `public/og-default.jpg` is the fallback OpenGraph image, inherited from the
  starter. Worth replacing.
- `pnpm-lock.yaml` is committed on purpose so CI installs the same tree.
- Port 9000 is Tina's datalayer. If it is already in use, pass
  `--datalayer-port` rather than killing whatever holds it.
