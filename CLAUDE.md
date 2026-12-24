# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Project

Documentation website for [Spatial Design System](https://github.com/SpatialHub-MENDELU/spatial-design-system)
(SDS), a library of A-Frame components for AR/VR. Built with [VitePress](https://vitepress.dev) + Vue 3,
Tailwind and SCSS, published at https://sds.spatialhub.cz. It also contains an in-browser Playground
(`src/playground/`, `src/vue/playground/`) running on WebContainers.

The library source lives in the separate `spatial-design-system` repository. This site uses the published
npm package (`spatial-design-system` in `package.json`), so docs for unreleased library features only work
in live examples after a new library version is published and the dependency is bumped.

## Commands

```bash
npm install
npm run dev            # dev server at http://localhost:5174
npm run build          # Tailwind build + vitepress build into .vitepress/dist
npm run build-preview  # build and serve the production build
```

Pushing to `main` deploys the site to GitHub Pages (`.github/workflows/deploy.yml`).

## Layout

- `.vitepress/config.mts` – site config: sidebar/nav, `<head>` scripts and the Vite config.
  A-Frame is loaded from npm by `.vitepress/theme/index.js`, only in the browser. The physics for games
  is loaded by `spatial-design-system/components/game/setup.js` on pages which need it. Never add a second
  copy of A-Frame, e.g. from a CDN.
- `src/getting-started/`, `src/guidelines/` – prose pages.
- `src/ar-vr-components/` – one page per SDS component (e.g. `grid.md`, `flexbox.md`).
- `src/ar-vr-primitives/` – one page per SDS primitive (e.g. `menu.md`, `button.md`).
- `src/game-components/` – game components and demo games. `examples/*.html` are scenes used by
  `src/vue/GameExample.vue` both as the running example and as the displayed code. Its images are in
  `src/public/game_images/examples/`.
- `src/public/templates/` – project templates, used by the playground and by `npx degit` in the docs.
  A new file must be added also to `template-files.json`.
- `src/vue/playground/services/` – `webContainersService` runs projects, `projectService` saves them to
  IndexedDB of the browser after each change.
- `src/vue/ComponentExample.vue` – the tabbed "Output / Code" block used on almost every page.
- `src/public/` – static assets served from `/`.

## Writing a component page

Follow the existing pages (see `README.md` for the full pattern):

1. Frontmatter `title`, then a `<script setup lang="ts">` that dynamically imports the needed SDS files in
   `onMounted` (e.g. `await import("spatial-design-system/components/menu.js")`) and sets `renderScene`.
2. Examples use `<ComponentExample>` with a `#output` template (live A-Frame markup, guarded by
   `v-if="renderScene"`) and a `#code` template with fenced `js`/`html` blocks. Keep both in sync.
   Fenced code blocks nested in HTML tags must be separated by blank lines.
3. End with a `## Props` table: `| Property | Type | Default | Description |`, property names in
   `_italics_`, enums written as `` enum(`a`, `b`) ``.
   The scene of `<ComponentExample>` has the `interaction` component, so do not add a cursor or a raycaster.
4. New pages must be added to the sidebar in `.vitepress/config.mts`.

Keep prop names, defaults and behaviour consistent with the library source; check the component's
`schema` in `spatial-design-system` when in doubt.

## Verifying changes

Run `npm run build` to catch broken markdown/Vue, and check the page in `npm run dev`. The playground
needs access to stackblitz.com (WebContainers).
