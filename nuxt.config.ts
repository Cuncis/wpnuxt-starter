// nuxt.config.ts
export default defineNuxtConfig({
  // ─── Modules ────────────────────────────────────────────────────────────────
  modules: [
    '@wpnuxt/core',
    '@wpnuxt/blocks',
  ],

  // ─── WPNuxt Config ──────────────────────────────────────────────────────────
  wpNuxt: {
    // 👇 Replace with your WordPress site URL
    wordpressUrl: process.env.WORDPRESS_URL || 'https://your-wordpress-site.com',
  },

  wpNuxtBlocks: {
    // Allow Nuxt Image to optimize images from your WP domain
    imageDomains: [
      process.env.WORDPRESS_DOMAIN || 'your-wordpress-site.com',
    ],
  },

  // ─── Rendering ──────────────────────────────────────────────────────────────
  // Use SSR for dynamic content. Switch to 'static' for full SSG.
  ssr: true,

  // ─── Runtime Config ─────────────────────────────────────────────────────────
  runtimeConfig: {
    public: {
      wordpressUrl: process.env.WORDPRESS_URL || 'https://your-wordpress-site.com',
    },
  },

  // ─── Nitro (Server) ─────────────────────────────────────────────────────────
  nitro: {
    // Enable ISR - pages are cached and revalidated in the background
    routeRules: {
      '/': { isr: 60 },  // revalidate every 60s
      '/blog/**': { isr: 60 },
      '/page/**': { isr: 300 }, // revalidate every 5 min
    },
  },

  // ─── App Head ───────────────────────────────────────────────────────────────
  app: {
    head: {
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
  },

  // ─── CSS ────────────────────────────────────────────────────────────────────
  css: ['~/assets/css/main.css'],

  // ─── DevTools ───────────────────────────────────────────────────────────────
  devtools: { enabled: true },

  compatibilityDate: '2024-11-01',
})
