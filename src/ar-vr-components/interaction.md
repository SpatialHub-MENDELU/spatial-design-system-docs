---
title: interaction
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

The `interaction` component on the scene makes our elements react to a mouse, a touchscreen, controllers and hands. All devices send the same events.

## Example

UI elements need nothing extra. Other elements need [clickable](/ar-vr-components/clickable), [hoverable](/ar-vr-components/hoverable), [draggable](/ar-vr-components/draggable) or [stretchable](/ar-vr-components/stretchable).

Click the box. Its color changes with every click.

<ComponentExample :fixed="true">

<template #output v-if="renderScene">
<a-box
  id="interactionBox"
  position="0 1.6 -3"
  rotation="0 45 0"
  color="#018A6C"
  clickable
  @click="(event) => event.target.setAttribute('color', event.target.getAttribute('color') === '#018A6C' ? '#ED7046' : '#018A6C')"
></a-box>
</template>

<template #code>

```js
import "spatial-design-system/components/interaction.js";
import "spatial-design-system/components/clickable.js";
import "spatial-design-system/components/controllers.js";
import "spatial-design-system/components/ar/hands.js";
```

```html
<a-scene interaction>
  <!-- For controllers and hands. The mouse and the touchscreen work without it. -->
  <a-entity id="rig" controllers hands>
    <a-camera></a-camera>
  </a-entity>

  <a-box id="box" position="0 1.6 -3" color="#018A6C" clickable></a-box>
</a-scene>
```

```js
document.getElementById("box").addEventListener("click", (event) => {
  event.target.setAttribute("color", "#ED7046");
});
```

</template>

</ComponentExample>

## Props

| Property         | Type   | Default                        | Description                                                                                                  |
| ---------------- | ------ | ------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| _sources_        | array  | mouse, touch, controller, hand | Devices that are used.                                                                                       |
| _far_            | number | 100                            | Reach of the mouse, touches and distant pinches, in meters. Controllers have their own _raycastLength_.       |
| _touchTolerance_ | number | 0.02                           | How far from an element a fingertip still touches it, in meters. UI elements are flat, so do not set it to 0. |

## How the devices work

| Device      | Points by                     | Clicks by                         |
| ----------- | ----------------------------- | --------------------------------- |
| Mouse       | cursor                        | left button                       |
| Touchscreen | touch, also in an AR session  | tap                               |
| Controller  | ray                           | trigger                           |
| Hand        | ray of the hand               | pinch                             |
| Finger      | touching the element          | touch with a stretched index finger |

- A click is sent on release, and only if the press started on the same element. Moving away cancels it.
- A finger clicks as soon as it touches the element.

### What a pinch does

One pinch does one thing:

- on a corner of a [stretchable](/ar-vr-components/stretchable) element, it stretches the element,
- elsewhere inside of a [draggable](/ar-vr-components/draggable) element, it drags the element,
- at a distance, it clicks.

## Events

These events are sent to the element. They bubble, so you can also listen on a parent or on the scene.

| Event                                             | Sent when                                                                |
| ------------------------------------------------- | ------------------------------------------------------------------------ |
| _hover-started_, _hover-ended_                    | A pointer, a hand or a finger enters and leaves the element. Touches on a screen do not send it. |
| _press-started_, _press-ended_                    | A button, a finger or a pinch is pressed and released.                    |
| _click_                                           | The element is clicked.                                                  |
| _drag-started_, _drag-moved_, _drag-ended_        | A [draggable](/ar-vr-components/draggable) element is moved.             |
| _stretch-started_, _stretch-moved_, _stretch-ended_ | A [stretchable](/ar-vr-components/stretchable) element is resized.     |

The scene also receives _click-nothing_ after a click beside all elements, e.g. to close a menu.

### Event detail

All these events have the same `detail`:

| Field          | Value                                                                                 |
| -------------- | ------------------------------------------------------------------------------------- |
| `source`       | `"mouse"`, `"touch"`, `"controller"` or `"hand"`                                      |
| `side`         | `"left"`, `"right"`, or `null` for a mouse and a touchscreen                          |
| `sourceEl`     | Entity of the controller or the hand, or `null`                                       |
| `point`        | Position in the world, a `THREE.Vector3`                                              |
| `button`       | Button of a controller: `"trigger"`, `"grip"`, `"a"`, `"b"`, `"x"`, `"y"`, `"menu"`, `"trackpad"` or `"thumbstick"`. Otherwise `null`. |
| `intersection` | Intersection of the ray from three.js, or `null`                                      |

```js
el.addEventListener("click", (event) => {
  const { source, side } = event.detail;
  console.log(`Clicked by ${side ?? ""} ${source}`);
});
```

::: warning
Do not combine `interaction` with the A-Frame component `cursor` for the same elements, they would be clicked twice. The library `super-hands` cannot be used together with our library, because it has components with the same names.
:::
