---
title: draggable
---

<script setup lang="ts">
import ComponentExample from "../vue/ComponentExample.vue";
</script>

# {{ $frontmatter.title }}

The `draggable` component lets users move and rotate an element with a hand or a controller. A mouse and a touchscreen cannot drag.

- **Hand:** pinch inside of the element.
- **Controller:** point at the element and hold the grip. It works also at a distance.

## Example

<ComponentExample :fixed="true" :hideOutput="true">

<template #code>

```js
import "spatial-design-system/components/autoXr.js";
import "spatial-design-system/components/interaction.js";
import "spatial-design-system/components/controllers.js";
import "spatial-design-system/components/ar/hands.js";
import "spatial-design-system/components/draggable.js";
```

```html
<a-scene auto-xr interaction>
  <a-entity id="rig" controllers hands>
    <a-camera></a-camera>
  </a-entity>
  <a-box position="0 1.3 -0.5" width="0.2" height="0.2" depth="0.2" color="#018A6C" draggable></a-box>
</a-scene>
```

</template>

</ComponentExample>

## Props

| Property  | Type    | Default | Description                                                                                                 |
| --------- | ------- | ------- | ----------------------------------------------------------------------------------------------------------- |
| _enabled_ | boolean | true    | Whether the element can be dragged. `false` also ends a drag that is in progress.                           |
| _buttons_ | array   | grip    | Buttons of a controller that drag: `trigger`, `grip`, `a`, `b`, `x`, `y`, `menu`, `trackpad`, `thumbstick`. |

::: warning
Use `draggable="enabled: false"` to stop dragging. `draggable="false"` has no effect, because A-Frame ignores a single value here.
:::

## Events

The events are sent to the element, with the common [event detail](/ar-vr-components/interaction#event-detail).

| Event          | Sent when                             |
| -------------- | ------------------------------------- |
| _drag-started_ | The element is taken.                 |
| _drag-moved_   | The element moves, in every frame.    |
| _drag-ended_   | The element is released.              |

```js
box.addEventListener("drag-ended", () => {
  savePosition(box.object3D.position);
});
```

## Usage Tips

- A panel with `draggable` can be taken also by the elements in it, e.g. by a button. The button is then not clicked.
- The other hand can take the element over.
- An element can be both `draggable` and [stretchable](/ar-vr-components/stretchable). Corners stretch it, the rest drags it. On very small elements, lower _maxCornerSelectDistance_ of `stretchable`, otherwise a corner is always near.
