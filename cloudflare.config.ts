import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "tanstack-cloudflare-template",
    compatibilityDate: "2026-11-05",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "@tanstack/react-start/server-entry",
    observability: {
      enabled: true,
    },
    env: {
      GREETING: bindings.text("Hello from Cloudflare Workers!"),
    },
  },
});
