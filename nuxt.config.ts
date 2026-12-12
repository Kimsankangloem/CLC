// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: false },
  ssr: true,
  modules: ['@nuxtjs/tailwindcss'],
  tailwindcss: {
    cssPath: '~/assets/css/main.css',
    configPath: 'tailwind.config.ts',
  },
  css: [
    '@fontsource/outfit/400.css',
    '@fontsource/outfit/500.css',
    '@fontsource/outfit/600.css',
    '@fontsource/outfit/700.css',
    '@fontsource/kantumruy-pro/400.css',
    '@fontsource/kantumruy-pro/500.css',
    '@fontsource/kantumruy-pro/600.css',
    '@fontsource/kantumruy-pro/700.css',
    '@fontsource/jetbrains-mono/400.css',
    '@fontsource/jetbrains-mono/500.css',
    '@fontsource/jetbrains-mono/600.css',
  ],
  app: {
    head: {
      title: 'CLC Auto Car Rental - Clear Rates & Reliable Vehicles',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'CLC Auto Car Rental in Cambodia. Check daily and monthly car rental rates, payment requirements, rental conditions, and vehicle availability in Khmer, English, and Chinese.',
        },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
  },
  nitro: {
    preset: 'static',
    prerender: {
      crawlLinks: true,
      routes: [
        '/',
        '/terms',
        '/staff',
        '/cars/toyota-prius',
        '/cars/toyota-camry-hybrid',
        '/cars/lexus-ct200h',
        '/cars/lexus-rx350',
        '/cars/toyota-highlander',
        '/cars/ford-ranger-4x4',
        '/cars/hyundai-staria',
      ],
    },
  },
})
