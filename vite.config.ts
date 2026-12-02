import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const { SITE_URL } = loadEnv(mode, '.', 'SITE_')

  return {
    build: { assetsInlineLimit: 0 },
    plugins: [{
      name: 'social-preview',
      transformIndexHtml: {
        order: 'post',
        handler() {
          if (!SITE_URL) return

          const url = new URL(SITE_URL)
          return [
            { tag: 'link', attrs: { rel: 'canonical', href: url.href } },
            { tag: 'meta', attrs: { property: 'og:url', content: url.href } },
            { tag: 'meta', attrs: { property: 'og:image', content: new URL('monokala-cover.webp', url).href } },
            { tag: 'meta', attrs: { property: 'og:image:alt', content: 'Ilustrasi tangan memegang cangkir kopi' } },
            { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary' } },
          ]
        },
      },
    }],
  }
})
