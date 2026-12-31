# PocketInk documentation

Standalone Astro Starlight project for https://docs.pocketink.net.

Use Node.js 24 or 26 and pnpm 12.31.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open http://127.0.0.1:4322/. Edit Markdown and MDX in `src/content/docs/` and navigation in `astro.config.mjs`.

Run `pnpm build` to generate the static site and search index in `dist/`. Use `pnpm preview` to test that build.
