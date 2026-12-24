---
title: Installation
---

# {{ $frontmatter.title }}

This section will help you to install Spatial Design System library for developing apps on your machine. 
Before that ensure you have already installed [Node.js](https://nodejs.org/en) and npm (included in Node.js).

Alternatively, you can start immediately in our [playground](/playground/editor) without installing anything on your system.

## Start from a template

The fastest way is one of our templates. They are ready to run and use [Vite](https://vitejs.dev):

| Template | Content |
| --- | --- |
| `vanilla` | JavaScript without a framework |
| `vue` | [Vue.js](https://vuejs.org) |
| `games` | Game with physics, see [game components](/game-components/setup) |

Copy a template to a new folder, here `vanilla` to `my-app`, and run it:

```bash
npx degit SpatialHub-MENDELU/spatial-design-system-docs/src/public/templates/vanilla my-app
cd my-app
npm install
npm run dev
```

The same templates are in our [playground](/playground/editor). You can download your project from there and continue on your computer.

If you use a template, you can skip to the [Quick Start](/getting-started/quick-start).

## Prepare project

Our library is prepared to be run in a modern JavaScript environment like Webpack or Vite.
If you don't have an existing project, you can create a new one using [Vite](https://vitejs.dev) by running the following command in your terminal:

```bash
npm create vite@latest
```

This will prompt you with some questions about your project. Name your project, choose **Vanilla** (or **Vue.js** if you prefer) as a framework and select **JavaScript** as a variant.

::: tip Note
We will demonstrate library features in both vanilla JavaScript (no framework) and [Vue.js](https://vuejs.org), but feel free to use any other framework you prefer.
:::

## Install the package

Navigate to the project folder and add Spatial Design System library:

```bash
npm install spatial-design-system
```

A-Frame is installed together with the library. You can also choose its version yourself, the library supports A-Frame 1.5 to 1.7:

```bash
npm install aframe@1.7
```

## Names of elements

All elements start with `sds-`, e.g. `<sds-button>`. The former names with `a-ar-` were removed in version 2.0, see [Migration to 2.0](/getting-started/migration-v2).

In Vue.js, mark the elements as custom elements in `vite.config.js`:

```js
vue({
  template: {
    compilerOptions: {
      isCustomElement: (tag) => tag.startsWith("a-") || tag.startsWith("sds-"),
    },
  },
})
```

## Autocompletion in your editor

Editors can suggest our elements and components, their properties and allowed values.

- **JetBrains IDEs** (WebStorm, PhpStorm, …) do it automatically.
- In **VS Code**, add this to `.vscode/settings.json` in your project:

```json
{
  "html.customData": ["./node_modules/spatial-design-system/ide/html-custom-data.json"]
}
```
