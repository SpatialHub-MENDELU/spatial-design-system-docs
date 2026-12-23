---
title: clickable
---

<script setup lang="ts">
import { ref, onMounted } from "vue";
import ComponentExample from "../vue/ComponentExample.vue";

const renderScene = ref(false);

onMounted(async () => {
  try {
    await import("spatial-design-system/components/clickable.js");
    renderScene.value = true;
  } catch (e) {
    console.error(e);
  }
});
</script>

# {{ $frontmatter.title }}

The `clickable` component makes an element react to clicks from a mouse, a touchscreen, controllers and hands. The element shrinks while it is pressed.

UI elements, such as `sds-button`, are clickable without it. Use it on them only for the animation or the options.

## Example

<ComponentExample :fixed="true">

<template #output v-if="renderScene">
<a-box position="-0.8 1.6 -3" color="#018A6C" clickable></a-box>
<a-sphere position="0.8 1.6 -3" radius="0.6" color="#ED7046" clickable="pressScale: 0.7"></a-sphere>
</template>

<template #code>

```js
import "spatial-design-system/components/interaction.js";
import "spatial-design-system/components/clickable.js";
```

```html
<a-scene interaction>
  <a-box position="-0.8 1.6 -3" color="#018A6C" clickable></a-box>
  <a-sphere position="0.8 1.6 -3" radius="0.6" color="#ED7046" clickable="pressScale: 0.7"></a-sphere>
</a-scene>
```

</template>

</ComponentExample>

The component [interaction](/ar-vr-components/interaction) is required on the scene. It also describes the `click` event.

## Props

| Property         | Type    | Default | Description                                                                                                                     |
| ---------------- | ------- | ------- | ------------------------------------------------------------------------------------------------------------------------------- |
| _enabled_        | boolean | true    | Set `false` to stop clicks, also on the parts of the element.                                                                   |
| _buttons_        | array   | trigger | Buttons of a controller that click: `trigger`, `grip`, `a`, `b`, `x`, `y`, `menu`, `trackpad`, `thumbstick`.                     |
| _pressAnimation_ | boolean | true    | Whether the element shrinks while it is pressed.                                                                                |
| _pressScale_     | number  | 0.9     | Size of the pressed element, relative to its normal size.                                                                       |
| _touchTolerance_ | number  | -1      | How far from the element a fingertip still touches it, in meters. With `-1` the value of [interaction](/ar-vr-components/interaction) is used. |

## Usage Tips

### Disabling

```html
<sds-button content="Send" clickable="enabled: false"></sds-button>
```

::: warning
`clickable="false"` does not disable the element, because A-Frame ignores a single value here.
:::

### More buttons of a controller

Other buttons than the trigger do not click, unless you add them. They always send `press-started` and `press-ended`.

```html
<a-box clickable="buttons: trigger, grip"></a-box>
```

```js
box.addEventListener("click", (event) => {
  if (event.detail.button === "grip") openDetails();
});
```

### Compound elements

On a menu, a list or a group of entities, the options apply to all parts. A part can have its own `clickable`.
