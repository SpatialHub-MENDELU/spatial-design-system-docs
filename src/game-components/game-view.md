---
title: game-view
---

<script setup>
import GameExample from "../vue/GameExample.vue";
import gameView from "./examples/game-view.html?raw";
import gameViewFull from "./examples/game-view-full.html?raw";
import DragonsQuest from "./demo-games/dragons-quest/DragonsQuest.vue";
import ForestFlight from "./demo-games/forest-flight/ForestFlight.vue";
</script>

# {{ $frontmatter.title }}

The `game-view` component controls the camera of a game. The camera can follow a character in several ways or stay in one place, and the player can zoom it.

## Import

[Set up the project](/game-components/setup) first. `setup.js` must be the first import.

```js
import "spatial-design-system/components/game/setup.js";
import "spatial-design-system/components/game/walk.js";
import "spatial-design-system/components/game/gameview.js";
```

## Example

<GameExample :code="gameView" image="game-view" controls="Use W, A, S, D to move." />

<<< ./examples/game-view.html

The `target` is a selector of the followed character.

## Types of camera

Try the differences between them:

<GameExample
  :code="gameView"
  image="game-view"
  :variants="{
    thirdPersonFollow: { 'game-view': 'type: thirdPersonFollow' },
    thirdPersonFixed: { 'game-view': 'type: thirdPersonFixed' },
    quarterTurn: { 'game-view': 'type: quarterTurn' },
    fixed: { 'game-view': 'type: fixed; position: 0 8 10; rotation: -35 0 0' },
  }"
  controls="Use W, A, S, D to move. With quarterTurn, rotate the camera by Q and E."
/>

| `type` | Camera |
| --- | --- |
| `thirdPersonFollow` | Stays behind the character and rotates with it. With a small `distance` and `height` it is similar to the first-person view. |
| `thirdPersonFixed` | Moves with the character, but does not rotate. |
| `quarterTurn` | Moves with the character. The player rotates it by 90° with `keyTurnLeft` and `keyTurnRight`. |
| `fixed` | Stays in the place given by `position` and `rotation`. No `target` is needed. |

## Example with all properties

<GameExample :code="gameViewFull" image="game-view-full" controls="Use W, A, S, D to move, Q and E to rotate the camera and the mouse wheel to zoom." />

::: details Show the code
<<< ./examples/game-view-full.html
:::

## Zoom

Set `zoom: true` to let the player zoom with the mouse wheel. It works in all types except for `fixed`. The camera moves along the line between (`minDistance`, `minHeight`) and (`maxDistance`, `maxHeight`).

<picture>
    <source srcset="../assets/game/Zoom.svg" media="(max-width: 576px)">
    <img src="../assets/game/Zoom.svg" alt="Zoom">
</picture>

With `minTilt` and `maxTilt`, the camera also tilts while zooming, for example to look more from above when it is farther.

::: warning Keep the starting values aligned with one end of each range
The zoom maps a single progress value (0 → 1) across the whole zoom line, so every
range-based attribute moves together. Because of this, the initial `distance`, `height`,
and `tilt` you set are **not** recalculated until the player actually scrolls — they are
used exactly as written for the first frame.

To avoid a visible jump on the first scroll, always set each starting value to match
**the same end** of its range — either all the minimum values (fully zoomed in) or all
the maximum values (fully zoomed out):

- `distance` must equal `minDistance` **or** `maxDistance`
- `height` must equal `minHeight` **or** `maxHeight` (the same end as `distance`)
- `tilt` must equal `minTilt` **or** `maxTilt` (the same end), when tilt interpolation is enabled

Mixing ends (for example starting at `maxDistance` but `minHeight`) places the camera
off the zoom line, so the first scroll will snap it back onto the line.
:::

## Demo games

**Dragon's Quest** uses `type: thirdPersonFollow`.

<DragonsQuest />

**Forest Flight** uses `type: thirdPersonFixed`.

<ForestFlight />

Authors of the models are listed in [Credits](/game-components/credits).

## Props
| Property | Type | Default | Description | Used in |
|---|---|---|---|-|
|_target_|selector|-|Specifies the entity that the camera should follow.|thirdPersonFixed, thirdPersonFollow, quarterTurn|
|_height_|number|5|Sets the vertical height of the camera above the target entity.|thirdPersonFixed, thirdPersonFollow, quarterTurn|
|_distance_|number|5|Defines the horizontal distance between the camera and the target.|thirdPersonFixed, thirdPersonFollow, quarterTurn|
|_tilt_|number|-20|Controls the vertical angle of the camera in degrees, tilting it toward the target.|thirdPersonFixed, thirdPersonFollow, quarterTurn|
|_type_|enum(thirdPersonFixed, thirdPersonFollow, fixed, quarterTurn)|thirdPersonFixed|Selects the camera mode and behavior.||
|_cameraOffsetAngle_|string|auto|Angle in degrees by which the camera is rotated around the target. `auto` uses `forwardOffsetAngle` of `walk` or `fly`, so the camera is behind the character.|thirdPersonFixed, thirdPersonFollow, quarterTurn|
|_zoom_|boolean|false|Enables or disables zooming with the mouse wheel.|thirdPersonFixed, thirdPersonFollow, quarterTurn|
|_zoomSpeed_|number|0.3|Defines how fast the camera moves when zooming in or out.|thirdPersonFixed, thirdPersonFollow, quarterTurn|
|_minDistance_|number|2|Sets the minimum allowed horizontal distance from the target or start position.|thirdPersonFixed, thirdPersonFollow, quarterTurn|
|_maxDistance_|number|15|Sets the maximum allowed horizontal distance from the target or start position.|thirdPersonFixed, thirdPersonFollow, quarterTurn|
|_minHeight_|number|2|Sets the minimum allowed height of the camera.|thirdPersonFixed, thirdPersonFollow, quarterTurn|
|_maxHeight_|number|15|Sets the maximum allowed height of the camera.|thirdPersonFixed, thirdPersonFollow, quarterTurn|
|_minTilt_|number|—|Camera tilt in degrees when fully zoomed in (at `minDistance`). Optional; when set with `maxTilt`, tilt is interpolated across the zoom range instead of staying fixed at `tilt`.|thirdPersonFixed, thirdPersonFollow, quarterTurn|
|_maxTilt_|number|—|Camera tilt in degrees when fully zoomed out (at `maxDistance`). Optional; pairs with `minTilt`.|thirdPersonFixed, thirdPersonFollow, quarterTurn|
|_rotationSpeed_|number|5|Defines how fast the camera rotates between 90-degree steps.|quarterTurn|
|_keyTurnLeft_|string|q|Defines the key used to rotate the camera 90 degrees to the left.|quarterTurn|
|_keyTurnRight_|string|e|Defines the key used to rotate the camera 90 degrees to the right.|quarterTurn|
|_position_|string|0 10 0|Sets the initial position of the camera in the scene.|fixed|
|_rotation_|string|-20 0 0|Sets the initial rotation of the camera in degrees.|fixed|

## Events

The `game-view` component emits the following events when the camera changes, so other
components can react to the view:

| Event          | Parameters                            | Description                                                      |
| -------------- | ------------------------------------- | ---------------------------------------------------------------- |
| _zoom-changed_ | `{ distance: number, height: number, tilt: number }`| Emitted when the camera zoom changes (requires `zoom`). Returns the new camera `distance`, `height`, and `tilt`. |
| _view-rotated_ | `{ angle: number }`                   | Emitted when the view is rotated by a quarter turn (requires `quarterTurn`). Returns the new target angle in degrees. |

::: tip Note
You can listen to these events to sync UI (such as a minimap or compass) with the camera.

```js
el.addEventListener("view-rotated", (event) => {
  console.log(event.detail.angle);
});
```
:::
