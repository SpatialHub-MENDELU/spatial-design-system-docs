---
title: hands
---

# {{ $frontmatter.title }}

The `hands` component adds tracked hands to the scene. The [interaction](/ar-vr-components/interaction) component then lets them hover, click, drag and stretch.

## Example

```js
import "spatial-design-system/components/autoXr.js";
import "spatial-design-system/components/interaction.js";
import "spatial-design-system/components/ar/hands.js";
import "spatial-design-system/primitives/ar-button.js";
```

```html
<a-scene auto-xr interaction>
  <!-- The hands are added to the entity with the id "rig" -->
  <a-entity id="rig" hands>
    <a-camera></a-camera>
  </a-entity>

  <!-- Can be pressed by a finger, or by a pinch at a distance -->
  <sds-button position="0 1.5 -0.5" content="Button"></sds-button>
</a-scene>
```

## Props

| Property         | Type    | Default | Description                                |
| ---------------- | ------- | ------- | ------------------------------------------ |
| _leftEnabled_    | boolean | true    | Whether to create and track the left hand  |
| _rightEnabled_   | boolean | true    | Whether to create and track the right hand |
| _leftHandColor_  | color   | #edccb6 | Color for the left hand model              |
| _rightHandColor_ | color   | #edccb6 | Color for the right hand model             |

## Gestures

| Gesture                                        | What it does                                                                          |
| ---------------------------------------------- | ------------------------------------------------------------------------------------- |
| Touching an element with a pointing finger     | Click                                                                                 |
| Pinch at a distance                            | Click                                                                                 |
| Pinch inside of an element                     | Drags it, if it is [draggable](/ar-vr-components/draggable)                           |
| Pinch on a corner of an element                | Resizes it, if it is [stretchable](/ar-vr-components/stretchable)                     |

A finger is pointing when the index finger is stretched and the others are closed.

For pinches that are not related to any element, listen for the A-Frame events `pinchstarted`, `pinchmoved` and `pinchended` on the scene.

## Limitations

The device must support hand tracking, e.g. Meta Quest. Browsers on phones do not, there the touchscreen works instead.
