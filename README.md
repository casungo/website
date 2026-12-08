# Casungo website

Alessandro’s personal website includes a bilingual portfolio, a project catalog, photo galleries, and a Spotify Now Playing widget. It uses Astro 7 with server rendering, Svelte 5, Tailwind CSS 4, and DaisyUI 5, and runs on Cloudflare Workers.

## Local development

Use Node.js 22 (at least 22.12) and the pnpm version pinned in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:4321`. The root redirects to `/it/`, and the English version is available at `/en/`.

The Spotify Now Playing endpoint (`/api/spotifynowplaying.json`) uses three optional server-side variables. To enable it locally, copy [`.env.example`](.env.example) to `.env` and fill in `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`, and `SPOTIFY_REFRESH_TOKEN`.

## Scripts

| Command                  | Purpose                                               |
| ------------------------ | ----------------------------------------------------- |
| `pnpm dev`               | Start the Astro development server.                   |
| `pnpm build`             | Build the Cloudflare Worker and its assets.           |
| `pnpm check`             | Run Astro and TypeScript diagnostics.                 |
| `pnpm test`              | Run the Vitest suite once.                            |
| `pnpm format:check`      | Check formatting with Prettier.                       |
| `pnpm galleries:verify`  | Check gallery image dimensions against the manifest.  |
| `pnpm images:dimensions` | Regenerate the dimensions manifest from CDN images.   |
| `pnpm cfPreview`         | Build and preview locally with Wrangler on port 9001. |
| `pnpm cfDeploy`          | Build and deploy with Wrangler.                       |

## Photo galleries

Add or edit a dated Markdown file in `src/galleries/`. Reference the CDN paths in the `heroImage` and `images` frontmatter fields. Once those images are available on `cdn.casungo.top`, run `pnpm images:dimensions` and `pnpm galleries:verify`. Include the updated `src/galleries/image-dimensions.json` with the gallery change.

## Cloudflare deployment

The Worker configuration lives in `wrangler.jsonc`. Use `pnpm cfPreview` to check the built Worker locally. Before running `pnpm cfDeploy` with authenticated Wrangler, follow the canonical-domain and Cloudflare route ownership check in [PRODUCT.md](PRODUCT.md). Set the Spotify variables as Worker secrets if Now Playing is enabled in production.
