import tailwindcss from "@tailwindcss/vite";
import { voidReact } from "@void/react/plugin";
import { defineConfig, lazyPlugins } from "vite-plus";
import { voidPlugin } from "void";

export default defineConfig({
  fmt: {
    ignorePatterns: [".cloudflare/**", ".void/**", ".void-wrangler.jsonc"],
    sortImports: {
      groups: [
        ["side_effect"],
        ["builtin"],
        ["external"],
        ["internal"],
        ["parent"],
        ["sibling"],
        ["index"],
        ["type"],
      ],
    },
    sortTailwindcss: {
      stylesheet: "./src/styles.css",
      attributes: ["className"],
    },
    sortPackageJson: {
      sortScripts: true,
    },
  },
  lint: {
    plugins: ["react", "react-perf", "import", "jsx-a11y", "promise"],
    options: {
      typeAware: true,
      typeCheck: true,
    },
    env: {
      node: true,
      browser: true,
    },
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: {
      "vite-plus/prefer-vite-plus-imports": "error",
    },
    overrides: [
      {
        // Void reads pages, layouts, and config files through their default exports.
        files: ["pages/**/*.tsx", "*.config.ts", "env.ts"],
        rules: {
          "no-default-export": "off",
        },
      },
    ],
  },
  staged: {
    "*.{js,jsx,ts,tsx,json,css}": "vp check --fix",
  },
  plugins: lazyPlugins(() => [tailwindcss(), voidPlugin(), voidReact()]),
  test: {
    passWithNoTests: true,
  },
});
