---
title: hoverable
---

<script setup lang="ts">
import { ref, onMounted } from "vue";
import ComponentExample from "../vue/ComponentExample.vue";

const renderScene = ref(false);

onMounted(async () => {
  try {
    await import("spatial-design-system/components/hoverable.js");
    await import("spatial-design-system/primitives/ar-button.js");
    renderScene.value = true;
  } catch (e) {
    console.error(e);
  }
});
</script>

# {{ $frontmatter.title }}

The `hoverable` component highlights an element while a mouse, a controller, a hand or a finger points at it. A touchscreen has no hover.

## Example

Move the mouse over the objects.

<ComponentExample :fixed="true">

<template #output v-if="renderScene">
<a-box position="-0.8 1.6 -3" rotation="0 30 0" color="#018A6C" hoverable></a-box>
<sds-button position="0.8 1.6 -3" size="large" content="Button" hoverable="color: #03FCC6; padding: 0.02"></sds-button>
</template>

<template #code>

```js
import "spatial-design-system/components/interaction.js";
import "spatial-design-system/components/hoverable.js";
import "spatial-design-system/primitives/ar-button.js";
```

```html
<a-scene interaction>
  <a-box position="-0.8 1.6 -3" rotation="0 30 0" color="#018A6C" hoverable></a-box>
  <sds-button
    position="0.8 1.6 -3"
    size="large"
    content="Button"
    hoverable="color: #03FCC6; padding: 0.02"
  ></sds-button>
</a-scene>
```

</template>

</ComponentExample>

The component [interaction](/ar-vr-components/interaction) is required on the scene.

## Props

| Property  | Type   | Default | Description                                               |
| --------- | ------ | ------- | --------------------------------------------------------- |
| _color_   | color  | #545454 | Color of the highlight.                                   |
| _opacity_ | number | 0.4     | Opacity of the highlight.                                 |
| _padding_ | number | 0.005   | Distance of the highlight from the element, in meters.    |

## Events

The element receives `hover-started` and `hover-ended`, see [the event detail](/ar-vr-components/interaction#event-detail). Use them for your own effect:

```js
el.addEventListener("hover-started", () => el.setAttribute("color", "#03FCC6"));
el.addEventListener("hover-ended", () => el.setAttribute("color", "#018A6C"));
```

## Usage Tips

On a menu or a list, only the part under the pointer is highlighted.
