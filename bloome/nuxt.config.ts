export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ssr: false,

  future: {
    compatibilityVersion: 4,
  },

  modules: [
    '@pinia/nuxt',
  ],

  runtimeConfig: {
    public: {
      // Override with NUXT_PUBLIC_SITE_URL in .env for production
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://bloome.studio',
    },
  },

  css: ['~/assets/css/main.css'],

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },

  app: {
    head: {
      // Default title — overridden per-page via useSeo()
      title: 'Bloomé — Edible Gardens',
      titleTemplate: '%s',

      htmlAttrs: {
        lang: 'en',
      },

      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        // Default description — overridden per-page
        { name: 'description', content: 'Handmade translucent flower jelly cakes, made to order. Brooklyn studio. Order 48 hours ahead.' },
        // Default Open Graph — overridden per-page
        { property: 'og:site_name', content: 'Bloomé' },
        { property: 'og:locale', content: 'en_US' },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'Bloomé — Edible Gardens' },
        { property: 'og:description', content: 'Handmade translucent flower jelly cakes, made to order. Brooklyn studio. Order 48 hours ahead.' },
        { property: 'og:image', content: 'https://bloome.studio/og-default.jpg' },
        // Default Twitter card
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:site', content: '@bloome_studio' },
        // Theme colour for browser chrome
        { name: 'theme-color', content: '#f7f3ee' },
      ],

      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=JetBrains+Mono:wght@400;500&display=swap',
        },
      ],
    },
  },
})
