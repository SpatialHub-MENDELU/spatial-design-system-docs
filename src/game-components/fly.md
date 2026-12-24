---
title: fly
---

<script setup>
import GameExample from "../vue/GameExample.vue";
import fly from "./examples/fly.html?raw";
import flyFull from "./examples/fly-full.html?raw";
import SpaceDefender from "./demo-games/space-defender/SpaceDefender.vue";
import DragonsQuest from "./demo-games/dragons-quest/DragonsQuest.vue";
import ForestFlight from "./demo-games/forest-flight/ForestFlight.vue";
</script>

# {{ $frontmatter.title }}

The `fly` component controls a flying character and its animations. It supports free flight in all directions, flight like an aircraft, and flight in one direction with dodging.

## Import

[Set up the project](/game-components/setup) first. `setup.js` must be the first import.

```js
import "spatial-design-system/components/game/setup.js";
import "spatial-design-system/components/game/fly.js";
import "spatial-design-system/components/game/gameview.js";
```

## Example

<GameExample :code="fly" image="fly" controls="Use W, A, S, D to move, Space to fly up and C to fly down." />

<<< ./examples/fly.html

The character has two parts, see [Parent and child](/game-components/setup#parent-and-child).

## Types of flight

Try the differences between them:

<GameExample
  :code="fly"
  image="fly"
  :variants="{
    freeDirectionalFlight: { 'fly': 'type: freeDirectionalFlight' },
    autoForward: { 'fly': 'type: autoForward' },
    autoForwardFixedDirection: { 'fly': 'type: autoForwardFixedDirection' },
  }"
  controls="Use W, A, S, D. In freeDirectionalFlight also Space to fly up and C to fly down."
/>

| `type` | Movement | Suitable for |
| --- | --- | --- |
| `freeDirectionalFlight` | `W` and `S` move the character forward and backward, `A` and `D` turn it, Space and `C` move it up and down. Without any input it stays in the air, or falls if `allowGravity` is `true`. | birds, dragons |
| `autoForward` | The character flies forward all the time. `W` and `S` tilt it up and down, `A` and `D` turn it. | aircraft, spaceships |
| `autoForwardFixedDirection` | The character flies forward all the time in the same direction. The keys only move it to the sides, up and down. | endless flight with obstacles |

## Example with all properties

<GameExample :code="flyFull" image="fly-full" controls="Use W, A, S, D to move, Space to fly up and Shift to sprint. The dragon falls, because allowGravity is true." />

::: details Show the code
<<< ./examples/fly-full.html
:::

- **Speed** of flying up, down and to the sides is the same as `speed`, unless you set `ascendSpeed`, `descendSpeed` and `horizontalSpeed`.
- **Pitch** is the tilt up and down, **roll** is the tilt to the sides. Limit them by `maxPitchDeg` and `maxRollDeg`, or turn them off by `allowPitch` and `allowRoll`.
- **Tilt returns to zero** when the player releases the keys. In `autoForward`, you can keep it by `autoLevelPitch: false` and `autoLevelRoll: false`.
- **Movement in one axis only** is possible by `canMoveVertically: false` or `canMoveHorizontally: false`.
- **Animations** are found by their names, `*` stands for any characters. The dragon in the example has only one animation, so it is used for everything.
- **A character flying sideways or backward** has a model with a different orientation, see [forwardOffsetAngle](/game-components/setup#forwardoffsetangle).

## Demo games

**Dragon's Quest** uses `type: freeDirectionalFlight`.

<DragonsQuest />

**Space Defender** uses `type: autoForward` and `npc-walk` for enemies.

<SpaceDefender />

**Forest Flight** uses `type: autoForwardFixedDirection`.

<ForestFlight />

Authors of the models are listed in [Credits](/game-components/credits).

## Props

| Property | Type                                                                 | Default | Description                                                                                                                                                                                                                                                                                                                                   | Flying type                        |
| :--- |:---------------------------------------------------------------------| :--- |:----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:-----------------------------------|
| _idleClipName_ | string                                                               | `*Flying_Idle*` | Name of the animation clip used when the character is idle.                                                                                                                                                                                                                                                                                   | All types                          |
| _flyClipName_ | string                                                               | `*Flying*` | Name of the animation clip used when the character is flying.                                                                                                                                                                                                                                                                                 | All types                          |
| _sprintClipName_ | string                                                               | `*Fast_Flying*` | Name of the animation clip used when the character is sprinting.                                                                                                                                                                                                                                                                              | All types                          |
| _keyUp_ | string                                                               | w | Key used to move the character forward/up.                                                                                                                                                                                                                                                                                                    | All types                          |
| _keyDown_ | string                                                               | s | Key used to move the character backward/down.                                                                                                                                                                                                                                                                                                 | All types                          |
| _keyLeft_ | string                                                               | a | Key used to move the character left.                                                                                                                                                                                                                                                                                                          | All types                          |
| _keyRight_ | string                                                               | d | Key used to move the character right.                                                                                                                                                                                                                                                                                                         | All types                          |
| _keyAscend_ | string                                                               | `" "` (space) | Key used to move the character upward while flying.                                                                                                                                                                                                                                                                                           | freeDirectionalFlight              |
| _keyDescend_ | string                                                               | c | Key used to move the character downward while flying.                                                                                                                                                                                                                                                                                         | freeDirectionalFlight              |
| _allowGravity_ | boolean                                                              | false | If true, gravity affects the character when not flying.                                                                                                                                                                                                                                                                                       | freeDirectionalFlight              |
| _speed_ | number                                                               | 4 | Defines the player's base flying speed.                                                                                                                                                                                                                                                                                                       | All types                          |
| _rotationSpeed_ | number                                                               | 40 | Defines the turning speed.                                                                                                                                                                                                                                                                                                                    | freeDirectionalFlight, autoForward |
| _ascendSpeed_ | number                                                               | 0 | Speed when ascending (moving up). When `0`, falls back to `speed`.                                                                                                                                                                                                                                                                            | freeDirectionalFlight, autoForwardFixedDirection |
| _descendSpeed_ | number                                                               | 0 | Speed when descending (moving down). When `0`, falls back to `speed`.                                                                                                                                                                                                                                                                         | freeDirectionalFlight, autoForwardFixedDirection |
| _horizontalSpeed_ | number                                                               | 0 | Speed when dodging horizontally to the sides. When `0`, falls back to `speed`.                                                                                                                                                                                                                                                                | autoForwardFixedDirection |
| _sprint_ | boolean                                                              | false | If true, the player can sprint when holding the sprintKey, increasing their speed to sprintSpeed.                                                                                                                                                                                                                                             |  All types              |
| _keySprint_ | string                                                               | shift | Key used to sprint with the character.                                                                                                                                                                                                                                                                                                        |  All types              |
| _sprintSpeed_ | number                                                               | 10 | Defines the sprinting speed when the sprint mode is active.                                                                                                                                                                                                                                                                                   |  All types              |
| _type_ | enum (freeDirectionalFlight, autoForward, autoForwardFixedDirection) | freeDirectionalFlight | freeDirectionalFlight, autoForward, autoForwardFixedDirection. Defines the flying mode and how the player turns the character.                                                                                                                                                                                                                | All types                          |
| _allowPitch_ | boolean                                                              | true | If true, the player can tilt the model up and down (change pitch).                                                                                                                                                                                                                                                                            | All types                          |
| _autoLevelPitch_ | boolean                                                              | true | Determines whether the model automatically returns its pitch to a neutral (level) position after being tilted up or down. Only autoForward flight type can have the false value.                                                                                                                                                              | autoForward                        |
| _maxPitchDeg_ | number                                                               | 20 | Maximum pitch angle in degrees the character can tilt up or down.                                                                                                                                                                                                                                                                             | All types                          |
| _pitchSpeed_ | number                                                               | 60 | How fast the pitch angle changes when the player tilts up or down.                                                                                                                                                                                                                                                                            | All types                          |
| _allowRoll_ | boolean                                                              | true | If true, the player can roll the model left or right (bank sideways).                                                                                                                                                                                                                                                                         | All types                          |
| _autoLevelRoll_ | boolean                                                              | true | Determines whether the model automatically returns its roll (bank angle) to a neutral, level position after being tilted left or right. Only autoForward flight type can have the false value.                                                                                                                                                | autoForward                        |
| _maxRollDeg_ | number                                                               | 20 | Maximum roll angle in degrees the character can tilt left or right.                                                                                                                                                                                                                                                                           | All types                          |
| _rollSpeed_ | number                                                               | 60 | How fast the roll angle changes when the player banks left or right.                                                                                                                                                                                                                                                                          | All types                          |
| _forwardOffsetAngle_ | number                                                               | 0 | The angular offset (in degrees) that defines how much the model’s logical forward direction differs from its visual or model-space forward axis. In other words, it specifies how far the character’s or object’s “forward” (as understood by the user or game logic) is rotated relative to the model’s default orientation in the 3D scene. | All types                          |
| _canMoveVertically_ | boolean                                                              | true | If false, the character cannot move up/down (ascend/descend, pitch climb, or vertical dodging).                                                                                                                                                                                                                                              | All types                          |
| _canMoveHorizontally_ | boolean                                                              | true | If false, the character cannot move/turn left and right.                                                                                                                                                                                                                                                                                     | All types                          |

## Events

The `fly` component emits the following events on key movement interactions, so other
components can react to flight:

| Event              | Parameters                                                  | Description                                                      |
| ------------------ | ---------------------------------------------------------- | ---------------------------------------------------------------- |
| _fly-move-start_   | `{ direction: string, speed: number, rotationSpeed?: number }` | Emitted when the character starts moving. `direction` is one of `forward`, `backward`, `left`, `right`, `ascend`, or `descend`. `rotationSpeed` is included when turning (`left` / `right`). |
| _fly-move-stop_    | `{ direction: string }`                                    | Emitted when movement in a given direction stops.               |
| _fly-sprint-start_ | `{ speed: number }`                                        | Emitted when sprinting begins. Returns the sprint speed.        |
| _fly-sprint-stop_  | -                                                          | Emitted when sprinting ends.                                    |

::: tip Note
You can listen to these events to drive animations, sounds, or UI from flight movement.

```js
el.addEventListener("fly-move-start", (event) => {
  console.log(event.detail.direction, event.detail.speed);
});
```
:::
