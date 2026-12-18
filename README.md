# tanstack-cloudflare-template

A template for full-stack React applications powered by Void and Cloudflare Workers.

> The template moved from TanStack Start to Void. The repository name will follow.

## Tech Stack

- **Framework**: [Void](https://void.cloud) (React 19 through `@void/react`, Pages mode)
- **Routing**: Void Pages (file-based `pages/` with server loaders)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Hosting**: [Cloudflare Workers](https://developers.cloudflare.com/workers/)
- **Toolchain**: [Vite+](https://viteplus.dev/) (`vp` — Vite, Vitest, Oxlint, Oxfmt)
- **Git Hooks**: Vite+ hooks (`vp staged` / `.vite-hooks`)
- **Package Manager**: pnpm (via `vp install`)

## Documentation

- [Void docs](https://void.cloud/guide/)
- The same docs ship with the installed package in `node_modules/void/docs/`, matching the version in `package.json`.

## Prerequisites

- **Node.js**: This template requires Node.js 26 LTS, 26.12.0 or later (`engines.node`), which is also Void's floor on the 26 line. CI uses 26.15.0 via `setup-vp`. Vite+ itself supports Node.js 22.18+, 24.11+, or 26+, and Void supports 24.22+ or 26.12+; this template does not use Node.js 24.
- **pnpm**: provided by Vite+; see `packageManager` in `package.json`.
- **Vite+ CLI** (`vp`):

```bash
curl -fsSL https://vite.plus | bash
```

Then open a new shell (or ensure `~/.vite-plus/bin` is on your `PATH`) and run `vp help`.

A Cloudflare account is required only when you deploy.

## Getting started

After you create a repository from this template (or clone it):

```bash
cd tanstack-cloudflare-template
vp install        # Install dependencies (also runs `void prepare` to generate types)
vp run prepare    # Install Git hook dispatcher (also runs via prepare)
vp dev            # Start the Vite+ dev server
```

The app is served at **http://localhost:5173/** (Vite's default).

`package.json` scripts still work through pnpm (`pnpm dev`, `pnpm check`, …) or `vp run <script>`. Prefer the `vp` built-ins above for day-to-day work.

## Commands

```bash
vp install        # Install dependencies
vp run prepare    # Install Git hook dispatcher (also runs via prepare)
vp dev            # Start dev server (http://localhost:5173/)
vp build          # Production build (client + Worker)
vp preview        # Preview the production build
vp test           # Run tests (build first: the tests request the built Worker)
vp run test       # Build, then run tests once
vp check          # Format + lint + type-check
vp check --fix    # Autofix format/lint (also type-checks)
vp run deploy     # Build and deploy to Cloudflare Workers (`void deploy`)
pnpm exec void --help  # Void CLI (deploy, secrets, logs, rollback, database)
```

Test files should import from `vite-plus/test`, not `vitest`. Vitest is provided by `vite-plus` and is not a direct dependency, so `from "vitest"` will not resolve under pnpm.

Tests use `createTestApp()` from `void/testing`, which serves the built Worker from `.cloudflare/output/` in a local Workers runtime. Run `vp build` again after changing the app.

## Pages and server code

Each file in `pages/` is a route. A companion `.server.ts` file exports a `loader` that runs on the server; its return value becomes the page's props:

```ts
// pages/index.server.ts
import { defineHandler } from "void";
import { env } from "void/env";

import type { InferProps } from "void";

export type Props = InferProps<typeof loader>;

export const loader = defineHandler(() => {
  return { greeting: env.GREETING };
});
```

`pages/layout.tsx` wraps every page, and `pages/_not-found.tsx` and `pages/_error.tsx` render missing and failed pages. Site-wide `<head>` defaults such as the title and `lang` live in `void.config.ts`.

See [Pages routing](https://void.cloud/guide/pages-routing/overview) for actions, forms, and layouts, and [Server routing](https://void.cloud/guide/server-routing) for API routes in `routes/`.

## Environment variables and resources

Declare environment variables in `env.ts` and read them on the server with `import { env } from "void/env"`. Put local values in `.env` (gitignored). Void does not read `.dev.vars`. Set production values with:

```bash
pnpm exec void secret put <NAME>
```

Void infers Cloudflare resources from imports such as `void/db` (D1), `void/kv` (KV), `void/storage` (R2), and `void/ai` (Workers AI). It provides them locally in `vp dev` and creates them on deploy. Resource IDs are recorded in `void.lock.json`; commit it when it appears.

Types for `env.ts` and routes are generated into `.void/` (gitignored) by `void prepare`, which runs on install, `vp dev`, and `vp build`. `tsconfig.json` extends `.void/tsconfig.json`.

Worker settings (name, compatibility date, observability) live in `void.config.ts`. See [Void: Cloudflare](https://void.cloud/integrations/cloudflare).

## Deploy

A Cloudflare account is required. The first deploy opens your browser to sign in and asks which account to use:

```bash
vp run deploy
```

To pick the account without deploying, run `pnpm exec void connect --platform cloudflare`. In CI, set `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`. See [Void: Deployment](https://void.cloud/guide/deployment).

## Project Structure

```
pages/            # File-based pages and their server loaders (.server.ts)
src/styles.css    # Global styles (Tailwind)
tests/            # Tests against the built Worker
env.ts            # Environment variable schema
void.config.ts    # Void and Cloudflare Workers config
vite.config.ts    # Vite+ config (dev/build/lint/fmt/staged/test)
.vite-hooks/      # Project-owned Git hooks (pre-commit)
```
