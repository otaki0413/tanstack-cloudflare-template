import * as entrypoint from "@tanstack/react-start/server-entry" with { type: "cf-worker" };
import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "tanstack-cloudflare-template",
    compatibilityDate: "2026-12-08",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint,
    observability: {
      enabled: true,
    },
    env: {
      GREETING: bindings.text("Hello from Cloudflare Workers!"),
    },
  },
});
