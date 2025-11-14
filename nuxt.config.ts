// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["@sentry/nuxt/module"],
  runtimeConfig: {
    public: {
      dsn: process.env.SENTRY_DSN,
    },
  },
});
