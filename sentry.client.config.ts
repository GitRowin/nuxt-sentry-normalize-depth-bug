import * as Sentry from "@sentry/nuxt";

Sentry.init({
  dsn: useRuntimeConfig().public.dsn,
  normalizeDepth: 10,
});
