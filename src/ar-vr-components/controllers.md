---
title: controllers
---

# {{ $frontmatter.title }}

The `controllers` component adds the left and the right controller to the scene, each with a ray and a cursor at its end. The [interaction](/ar-vr-components/interaction) component then lets them hover, click and drag.

## Example

Below is an example of adding controllers to a scene.

```js
import "spatial-design-system/components/interaction.js";
import "spatial-design-system/components/controllers.js";
import "spatial-design-system/components/clickable.js";
import "spatial-design-system/components/hoverable.js";
```

```html
<a-scene interaction>
  <!-- Add them to a rig entity -->
  <a-entity id="rig" position="0 1.6 0" controllers="
    leftColor: #03FCC6;
    rightColor: #018A6C;
    cursorSize: 0.01;
    raycastLength: 10
  ">
    <a-camera></a-camera>
  </a-entity>
  
  <!-- Interactive objects will respond to controller events -->
  <a-box position="0 1.5 -5" color="#03FCC6" clickable hoverable></a-box>
</a-scene>
```

## Props

| Property        | Type     | Default   | Description                                                   |
|-----------------|----------|-----------|---------------------------------------------------------------|
| _leftEnabled_   | boolean  | true      | Whether to enable the left controller                         |
| _rightEnabled_  | boolean  | true      | Whether to enable the right controller                        |
| _leftColor_     | color    | #cfc7c6   | Color of the left controller ray and cursor                   |
| _rightColor_    | color    | #cfc7c6   | Color of the right controller ray and cursor                  |
| _cursorSize_    | number   | 0.01      | Size of the cursor sphere at the end of the ray (in meters)   |
| _raycastLength_ | number   | 10        | Maximum length of the controller raycast (in meters)          |

## Controller Events

Elements receive the [events of interaction](/ar-vr-components/interaction#events). They are the same as from the other devices, `detail.button` is the button.

The controllers themselves send the events of A-Frame, wherever they point. Listen for them on the scene:

| Event                                | Sent when                                        |
| ------------------------------------ | ------------------------------------------------ |
| _triggerdown_, _triggerup_           | The trigger is pressed and released.             |
| _gripdown_, _gripup_                 | The grip is pressed and released.                |
| _abuttondown_, _abuttonup_           | A button (right controller)                      |
| _bbuttondown_, _bbuttonup_           | B button (right controller)                      |
| _xbuttondown_, _xbuttonup_           | X button (left controller)                       |
| _ybuttondown_, _ybuttonup_           | Y button (left controller)                       |
| _thumbstickdown_, _thumbstickup_     | The thumbstick is pressed and released.          |

```js
scene.addEventListener("abuttondown", () => toggleMenu());
```
