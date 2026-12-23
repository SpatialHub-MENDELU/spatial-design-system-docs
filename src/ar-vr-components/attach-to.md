---
title: attach-to
---

<script setup lang="ts">
import ComponentExample from "../vue/ComponentExample.vue";
</script>

# {{ $frontmatter.title }}

The `attach-to` component keeps an element at a controller or at the wrist of a hand, e.g. a menu, a tool or a watch.

## Example

<ComponentExample :fixed="true" :hideOutput="true">

<template #code>

```js
import "spatial-design-system/components/autoXr.js";
import "spatial-design-system/components/interaction.js";
import "spatial-design-system/components/controllers.js";
import "spatial-design-system/components/ar/hands.js";
import "spatial-design-system/components/attachTo.js";
import "spatial-design-system/primitives/ar-button.js";
```

```html
<a-scene auto-xr interaction>
  <a-entity id="rig" controllers hands>
    <a-camera></a-camera>
  </a-entity>

  <!-- The other hand can press the button -->
  <sds-button
    attach-to="side: left; offset: 0 0.12 0; faceCamera: true"
    content="Menu"
    scale="0.3 0.3 0.3"
  ></sds-button>
</a-scene>
```

</template>

</ComponentExample>

## Props

| Property        | Type                  | Default          | Description                                                                                                       |
| --------------- | --------------------- | ---------------- | ----------------------------------------------------------------------------------------------------------------- |
| _side_          | enum(`left`, `right`) | right            | Which controller or hand to follow.                                                                               |
| _sources_       | array                 | controller, hand | What the element can follow. If both are tracked, the first one is used.                                          |
| _offset_        | vec3                  | 0 0 0            | Position relative to the controller or the wrist, in meters.                                                      |
| _rotation_      | vec3                  | 0 0 0            | Rotation relative to the controller or the wrist, in degrees.                                                     |
| _faceCamera_    | boolean               | false            | Turns the element to the camera. _rotation_ is then added to that direction.                                      |
| _hideUntracked_ | boolean               | true             | Hides the element while there is nothing to follow, so also outside of XR. With `false` it stays at the last place. |

## Usage Tips

- The axes of a controller and of a wrist differ. If one _offset_ does not suit both, use two elements, one with `sources: controller` and one with `sources: hand`.
- To follow another element, use [follow-element](/ar-vr-components/follow-element).
