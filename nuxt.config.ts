import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  modules: [
    '@pinia/nuxt',
    '@nuxt/fonts',
  ],

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  // Self-hosted Google fonts (downloaded at build → fully static, no runtime CDN calls).
  fonts: {
    families: [
      { name: 'Playfair Display', provider: 'google', weights: [400, 500, 600, 700] },
      { name: 'Inter', provider: 'google', weights: [300, 400, 500, 600] },
    ],
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'VANTA — Modern Luxury',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'VANTA — dark-luxe modern fashion. Considered pieces in a restrained palette.' },
      ],
    },
  },

  // Static generation for shared hosting: prerender every route by crawling links.
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/'],
      failOnError: false,
    },
  },
})
