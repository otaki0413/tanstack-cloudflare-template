import { defineConfig } from "void/config";

export default defineConfig({
  head: {
    title: "Void Cloudflare Template",
    htmlAttrs: { lang: "ja" },
    meta: [
      { charset: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
    ],
  },
  routing: {
    typedRoutes: true,
  },
  worker: {
    compatibility_date: "2026-12-08",
  },
  cloudflare: {
    name: "tanstack-cloudflare-template",
    observability: {
      enabled: true,
    },
  },
});
