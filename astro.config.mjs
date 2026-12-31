// @ts-check
import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'

export default defineConfig({
  site: 'https://docs.pocketink.net',
  server: { host: '127.0.0.1', port: 4322 },
  devToolbar: { enabled: false },
  integrations: [
    starlight({
      title: 'PocketInk Docs',
      logo: { src: './src/assets/pocketink-wordmark.svg', replacesTitle: true },
      routeMiddleware: './src/routeData.ts',
      customCss: ['./src/ink.css'],
      sidebar: [
        { label: 'Getting started', slug: '' },
        { label: 'Desktop simulator', slug: 'guides/simulator' },
        { label: 'Reader profiles', slug: 'reference/readers' },
        { label: 'PocketInk website', link: 'https://pocketink.net/' },
      ],
    }),
  ],
})
