---
title: controller-teleport
---

# {{ $frontmatter.title }}

The `controller-teleport` component enables instant teleportation in VR by pointing at a destination and pressing a controller button. This provides a comfortable locomotion method that minimizes motion sickness for many users.

## Example

Below is an example of a basic teleportation setup.

```js
import "spatial-design-system/components/controllers.js";
import "spatial-design-system/components/controllerTeleport.js";
```

```html
<a-scene>
  <!-- Simple environment with teleportable surface -->
  <a-sky color="#ECECEC"></a-sky>
  <a-plane position="0 0 0" rotation="-90 0 0" width="20" height="20" 
           color="#7BC8A4" class="teleportable"></a-plane>
  
  <!-- Camera rig with controllers and teleport -->
  <a-entity id="rig" controllers>
    <a-camera></a-camera>
    <a-entity controller-teleport="
      hand: right;
      button: trigger;
    "></a-entity>
  </a-entity>
</a-scene>
```

## Props

| Property           | Type    | Default       | Description                                                       |
|--------------------|---------|---------------|-------------------------------------------------------------------|
| _enabled_          | boolean | true          | Whether teleporting is on                                         |
| _hand_             | string  | "right"       | Which controller to use for teleporting ("left" or "right")       |
| _button_           | string  | "trigger"     | Controller button to activate teleport                            |
| _cameraHeight_     | number  | 0             | Added to the height of the surface after teleporting (in meters). Keep `0`, the headset already knows the height of the user. Set it only if the scene uses `xr="requestReferenceSpace: local"` |
| _interactionClass_ | string  | "teleportable" | CSS class of the surfaces, or of a group with the surfaces     |

## Events

The `controller-teleport` component emits the following event:

| Event        | Parameters                                            | Description                                                      |
| ------------ | ----------------------------------------------------- | ---------------------------------------------------------------- |
| _teleported_ | `{ from: object, to: object, intersection: object }`  | Emitted after a teleport completes. Returns the previous position (`from`), the new position (`to`), and the raycaster `intersection` that was teleported to. |

::: tip Note
Listen for `teleported` to react whenever the player moves to a new location.

```js
el.addEventListener("teleported", (event) => {
  console.log(event.detail.to);
});
```
:::

## Controller Buttons

The following buttons can be configured for teleportation:

| Button Value | Description                       |
|--------------|-----------------------------------|
| "trigger"    | Main trigger button (index finger)|
| "grip"       | Side grip button (middle finger)  |
| "a" / "b"    | Primary buttons on right controller |
| "x" / "y"    | Primary buttons on left controller  |

## Usage Tips

### Making Surfaces Teleportable

Add the class `teleportable` to the floor and to everything where the user can stand:

```html
<a-plane position="0 0 0" rotation="-90 0 0" width="20" height="20" class="teleportable"></a-plane>
```

Another class can be set by the `interactionClass` property:

```html
<a-entity controller-teleport="interactionClass: landing"></a-entity>
<a-plane position="0 0 0" rotation="-90 0 0" width="20" height="20" class="landing"></a-plane>
```

### Blocking the Ray

A [clickable](/ar-vr-components/clickable) element in front of a surface is clicked and the user stays. To block the ray with something that only stands in the way, e.g. a wall, give it the class `clickable`.

### Listening for Teleport Events

You can listen for teleport events to trigger actions when the user teleports:

```js
document.querySelector('[controller-teleport]').addEventListener('teleported', ()=>{
    // Perform actions based on the interaction
});
```

## Combining with Other Movement Options

For maximum accessibility, combine teleportation with smooth locomotion using the [controller-movement](/ar-vr-components/controller-movement) component:

```html
<a-entity id="rig" controllers>
  <a-camera></a-camera>
  <!-- Smooth movement with left hand -->
  <a-entity controller-movement="mainHand: left"></a-entity>
  <!-- Teleportation with right hand -->
  <a-entity controller-teleport="hand: right"></a-entity>
</a-entity>
```

This allows users to choose their preferred movement method based on comfort preferences.