---
title: Interactivity
---

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import ComponentExample from "../vue/ComponentExample.vue";

const renderScene = ref(false);

onMounted(async () => {
  try {
    await import("spatial-design-system/primitives/ar-switch");
    renderScene.value = true;
  } catch (e) {
    console.error(e);
  }
});
</script>

# {{ $frontmatter.title }}

Add the [interaction](/ar-vr-components/interaction) component to the scene. UI elements then react to a mouse, a touchscreen, controllers and hands.

## Setup

<ComponentExample :fixed="true">

<template #output v-if="renderScene">
<sds-switch position="0 1.6 -3" size="large" value="true" inset="true"></sds-switch>
</template>

<template #code>

```js
import "spatial-design-system/components/interaction.js";
import "spatial-design-system/primitives/ar-switch.js";
```

```html
<a-scene interaction>
  <sds-switch position="0 1.6 -3" size="large" value="true" inset="true"></sds-switch>
</a-scene>
```

</template>

</ComponentExample>

This is enough for a mouse and a touchscreen, also for touches in an AR session.

## Controllers and hands

For a headset, enter XR by [auto-xr](/ar-vr-components/auto-xr) and add [controllers](/ar-vr-components/controllers) and [hands](/ar-vr-components/hands) to an entity with the id `rig`. Users can then switch between them.

```js
import "spatial-design-system/components/autoXr.js";
import "spatial-design-system/components/interaction.js";
import "spatial-design-system/components/controllers.js";
import "spatial-design-system/components/ar/hands.js";
import "spatial-design-system/primitives/ar-button.js";
```

```html
<a-scene auto-xr interaction>
  <a-entity id="rig" controllers hands>
    <a-camera></a-camera>
  </a-entity>

  <sds-button position="0 1.5 -0.5" content="Button"></sds-button>
</a-scene>
```

## Other elements

UI elements are interactive by themselves. For other elements, choose what they can do:

| Component                                    | What it adds                                            | Devices            |
| -------------------------------------------- | ------------------------------------------------------- | ------------------ |
| [clickable](/ar-vr-components/clickable)     | Clicks and a press animation                            | all                |
| [hoverable](/ar-vr-components/hoverable)     | Highlight under the pointer                             | all but touchscreen |
| [draggable](/ar-vr-components/draggable)     | Moving and rotating                                     | controllers, hands |
| [stretchable](/ar-vr-components/stretchable) | Resizing by the corners                                 | controllers, hands |

They can be combined:

```html
<a-box position="0 1.3 -0.5" width="0.3" height="0.3" depth="0.3" clickable hoverable draggable></a-box>
```

## Reacting to users

All devices send the same events with the same `detail`:

```js
box.addEventListener("click", (event) => {
  console.log(event.detail.source); // "mouse", "touch", "controller" or "hand"
});
```

See [all events](/ar-vr-components/interaction#events).
