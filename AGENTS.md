## Void

- This project uses [Void](https://void.cloud), a full-stack Vite framework for Cloudflare Workers, in Pages mode with the React adapter (`@void/react`).
- Before working with Void, read the relevant Markdown docs in `node_modules/void/docs/`; they match the installed version. Start with `guide/pages-routing/overview.md` for pages and loaders and `reference/cli.md` for commands.

When the Void docs disagree with this template, follow this template, especially the `vp` CLI such as `vp run deploy`, the Node.js version floors, and the pnpm release-age policy.

# AGENTS.md

## Cursor Cloud specific instructions

This is a single-service app: a Void (React 19) SSR application that runs on
Cloudflare Workers, built with Vite+ (`vp`). Prefer the `vp` built-ins documented in
`README.md` (`vp install`, `vp dev`, `vp build`, `vp test`, `vp check`).
`package.json` scripts still work via `pnpm <script>` or `vp run <script>`.

Non-obvious caveats for this environment:

- Node / `vp` on PATH: ensure `~/.vite-plus/bin` is available (install with
  `curl -fsSL https://vite.plus | bash`). The default `/exec-daemon/node` is v22.14.0,
  which is too old for this template, and nvm's default in this image is Node 22
  (v22.23.2). `~/.bashrc` prepends that nvm bin (and Vite+ bin) to `PATH`. This
  template requires Node.js 26.12.0 or later. Before install, check, test, or build, run
  `nvm install 26.15.0 && nvm use 26.15.0`. Project CI uses Node 26.15.0 via
  `setup-vp`.

- Git hooks: the project uses Vite+ hooks (`.vite-hooks/` + `prepare: vp config`).
  Cursor manages `core.hooksPath` via a custom agent-hooks path, so `vp hooks enable`
  / `vp config` may leave that path unchanged here. That is benign for Cloud Agents
  (hooks still work for normal local clones). Do not force-overwrite Cursor's
  `core.hooksPath`. Startup install may use `--ignore-scripts` then `pnpm rebuild`
  for native deps (`esbuild` / `workerd` / `sharp`) if lifecycle scripts are noisy.
  With `--ignore-scripts`, also run `pnpm exec void prepare`: it generates the
  `.void/` types that `vp check` needs.

- Dev server: `vp dev` (or `pnpm dev`) serves on `http://localhost:5173/` (Vite
  default), not 3000. It renders SSR HTML directly (curling `/` returns
  "Hello World!"). Unknown routes render the custom 404 page from
  `pages/_not-found.tsx`.

- `vp test` uses Vitest and runs `*.test.ts(x)` files such as `tests/app.test.ts`
  (`passWithNoTests: true` keeps it green if none exist). The tests call
  `createTestApp()` from `void/testing`, which serves the built Worker, so run
  `vp build` first (`vp run test` does both). Import `test` / `expect` from
  `vite-plus/test`, not `vitest`. Keep test files out of `pages/` and `routes/`,
  where Void would treat them as routes.
