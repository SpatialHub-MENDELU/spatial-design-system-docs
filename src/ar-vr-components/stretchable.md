---
title: stretchable
---

<script setup lang="ts">
import ComponentExample from "../vue/ComponentExample.vue";
</script>

# {{ $frontmatter.title }}

The `stretchable` component lets users resize an element by its corners, with a hand or a controller. A mouse and a touchscreen cannot stretch.

- **Hand:** pinch a corner and move the hand.
- **Controller:** point at a corner, hold the trigger and move the controller.

## Example

<ComponentExample :fixed="true" :hideOutput="true">

<template #code>

```js
import "spatial-design-system/components/autoXr.js";
import "spatial-design-system/components/interaction.js";
import "spatial-design-system/components/controllers.js";
import "spatial-design-system/components/ar/hands.js";
import "spatial-design-system/components/stretchable.js";
```

```html
<a-scene auto-xr interaction>
  <a-entity id="rig" controllers hands>
    <a-camera></a-camera>
  </a-entity>

  <!-- Width and depth change independently, height stays -->
  <a-box
    position="-0.5 1.2 -0.7"
    width="0.4"
    height="0.4"
    depth="0.4"
    color="#03FCC6"
    stretchable="dimensionAxes: x, z"
  ></a-box>

  <!-- Keeps its proportions -->
  <a-box
    position="0.5 1.2 -0.7"
    width="0.4"
    height="0.4"
    depth="0.4"
    color="#2196F3"
    stretchable="mode: scale; maxSize: 2"
  ></a-box>
</a-scene>
```

</template>

</ComponentExample>

## Props

| Property                  | Type                        | Default    | Description                                                                                                    |
| ------------------------- | --------------------------- | ---------- | -------------------------------------------------------------------------------------------------------------- |
| _enabled_                 | boolean                     | true       | Whether the element can be stretched.                                                                          |
| _buttons_                 | array                       | trigger    | Buttons of a controller that stretch: `trigger`, `grip`, `a`, `b`, `x`, `y`, `menu`, `trackpad`, `thumbstick`. |
| _mode_                    | enum(`scale`, `dimensions`) | dimensions | `scale` keeps the proportions, `dimensions` resizes each axis separately.                                      |
| _dimensionAxes_           | array                       | x, y, z    | Axes that can be resized in the mode `dimensions`.                                                             |
| _maxSize_                 | number                      | 1.5        | Largest size, as a multiple of the original one.                                                               |
| _minSize_                 | number                      | 0.5        | Smallest size, as a multiple of the original one.                                                              |
| _maxBoxTouchDistance_     | number                      | 0.03       | How far from the surface of the element a pinch still takes it, in meters.                                     |
| _maxCornerSelectDistance_ | number                      | 0.06       | How far from a corner a pinch or a ray still takes it, in meters.                                              |

## Events

The events are sent to the element. They have the common [event detail](/ar-vr-components/interaction#event-detail) and `scale`, the current scale of the element.

| Event             | Sent when                                |
| ----------------- | ---------------------------------------- |
| _stretch-started_ | A corner is taken.                       |
| _stretch-moved_   | The size changes.                        |
| _stretch-ended_   | The corner is released.                  |

```js
box.addEventListener("stretch-ended", (event) => {
  saveScale(event.detail.scale);
});
```

## Usage Tips

- One hand can drag a [draggable](/ar-vr-components/draggable) element while the other one stretches it.
- With a controller, a button in the corner of a stretchable panel is clicked. A pinch there stretches the panel.
