# AGENTS.md

## Cursor Cloud specific instructions

### Project overview

This is a Taro 4.x cross-platform mini-program app ("主性格解析" — Personality Analysis) built with React 18 + TypeScript + Sass. It has no backend; all logic runs client-side.

### Running the app

The H5 (web) target is the only practical way to test in a headless Linux environment. Other targets (WeChat, Alipay, etc.) require platform-specific IDEs.

- **Dev server:** `pnpm dev:h5` — starts Vite dev server on `http://localhost:10086/`
- **Production build (H5):** `pnpm build:h5` — note: currently fails due to a `@vitejs/plugin-legacy` + `@babel/helper-compilation-targets` incompatibility (`'development' is not a valid target`). The dev server works fine.

### Lint

- **ESLint:** `npx eslint src/`
- **Stylelint:** `npx stylelint "src/**/*.scss"`

Both report pre-existing warnings/errors in the codebase; the tools themselves are functional.

### Gotchas

- After `pnpm install`, pnpm warns about ignored build scripts for native packages (`@swc/core`, `esbuild`, `@tarojs/binding`, etc.). The dev server still works because Vite falls back to its bundled esbuild. No action needed for development.
- There is no test framework configured — no test scripts, no test files, no testing dependencies.
- The `prepare` script runs `husky` to set up the commit-msg hook (commitlint with conventional commits).
