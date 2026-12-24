---
title: walk
---

<script setup>
import GameExample from "../vue/GameExample.vue";
import walk from "./examples/walk.html?raw";
import walkFull from "./examples/walk-full.html?raw";
import ZombieMaze from "./demo-games/z-maze/ZombieMaze.vue";
import VixensInstinct from "./demo-games/vixens-instinct/VixensInstinct.vue";
</script>

# {{ $frontmatter.title }}

The `walk` component moves a character with the keyboard or by clicking on the ground, and plays its animations. It supports several ways of turning and sprinting.

## Import

[Set up the project](/game-components/setup) first. `setup.js` must be the first import.

```js
import "spatial-design-system/components/game/setup.js";
import "spatial-design-system/components/game/walk.js";
import "spatial-design-system/components/game/gameview.js";
```

## Example

<GameExample :code="walk" image="walk" controls="Use W, A, S, D to move." />

<<< ./examples/walk.html

The character has two parts, see [Parent and child](/game-components/setup#parent-and-child).

## Types of movement

Try the differences between them:

<GameExample
  :code="walk"
  image="walk"
  :variants="{
    smoothTurn: { 'walk': 'turnType: smoothTurn' },
    stepTurnCardinal: { 'walk': 'turnType: stepTurnCardinal; rotationSpeed: 600', 'game-view': 'type: quarterTurn' },
    stepTurnDiagonal: { 'walk': 'turnType: stepTurnDiagonal; rotationSpeed: 600', 'game-view': 'type: quarterTurn' },
    targetWalk: { 'walk': 'targetWalk: true; rotationSpeed: 450', 'game-view': 'type: quarterTurn' },
    autoWalk: { 'walk': 'autoWalk: true' },
  }"
  controls="Use W, A, S, D to move. With targetWalk, click on the ground."
/>

| Type | Movement | Recommended `rotationSpeed` |
| --- | --- | --- |
| `turnType: smoothTurn` | `A` and `D` turn the character smoothly, `W` and `S` move it forward and backward. Suitable for a camera behind the character. | 90 |
| `turnType: stepTurnCardinal` | The character turns to one of 4 directions (↑ → ↓ ←) and walks there. Suitable for a camera which does not rotate with the character, such as `quarterTurn`, `thirdPersonFixed` or `fixed` in [game-view](/game-components/game-view). | 600 |
| `turnType: stepTurnDiagonal` | The same with 8 directions (↑ ↗ → ↘ ↓ ↙ ← ↖), by pressing two keys. | 600 |
| `targetWalk: true` | The character walks to the place where the player clicks. | 450 |
| `autoWalk: true` | The character walks forward without any input, the player only turns it. It can be combined with every `turnType`. | by `turnType` |

## Example with all properties

Except for `sprint`, the values are the default ones.

<GameExample :code="walkFull" image="walk-full" controls="Use W, A, S, D to move and hold Shift to sprint." />

::: details Show the code
<<< ./examples/walk-full.html
:::

- **Sprint** is turned on by `sprint`. The player holds `keySprint`.
- **Animations** are found by their names in the model. If the names are different in your model, change `walkClipName`, `idleClipName` and `sprintClipName`.
- **A character walking sideways or backward** has a model with a different orientation, see [forwardOffsetAngle](/game-components/setup#forwardoffsetangle).
- To let the character **jump**, add [jump](/game-components/jump).

## Demo games

**Zombie Maze** uses `turnType: smoothTurn` and `npc-walk` for zombies.

<ZombieMaze />

**Vixen's Instinct** uses `turnType: stepTurnDiagonal` and a fixed camera.

<VixensInstinct />

Authors of the models are listed in [Credits](/game-components/credits).

## Props

| Property               | Type                                                 | Default    | Description                                                                                                                                                                                                                                                                                                                                   |
|------------------------|------------------------------------------------------|------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| _walkClipName_         | string                                               | Walk       | Name of the animation clip used when the character is walking.                                                                                                                                                                                                                                                                                |
| _idleClipName_         | string                                               | Idle       | Name of the animation clip used when the character is idle.                                                                                                                                                                                                                                                                                   |
| _sprintClipName_       | string                                               | Gallop     | Name of the animation clip used when the character is sprinting.                                                                                                                                                                                                                                                                              |
| _turnType_             | enum(smoothTurn, stepTurnCardinal, stepTurnDiagonal) | smoothTurn | Defines the walking mode and how the player turns and moves.                                                                                                                                                                                                                                                                                  |
| _autoWalk_             | boolean                                              | false      | If true, the player will automatically start walking forward without input.                                                                                                                                                                                                                                                                   |
| _targetWalk_           | boolean                                              | false      | If true, enables point-and-click movement: the character walks toward the location where the player clicks.                                                                                                                                                                                                                                   |
| _speed_                | number                                               | 3        | Defines the player's base walking speed.                                                                                                                                                                                                                                                                                                      |
| _rotationSpeed_        | number                                               | 90         | Defines the turning speed for smoothTurn mode.                                                                                                                                                                                                                                                                                                |
| _sprint_               | boolean                                              | false      | If true, the player can sprint when holding the keySprint, increasing their speed to sprintSpeed.                                                                                                                                                                                                                                             |
| _keySprint_            | string                                               | shift      | Key used to sprint with the character.                                                                                                                                                                                                                                                                                                        |
| _sprintSpeed_          | number                                               | 6        | Defines the sprinting speed when the sprint mode is active.                                                                                                                                                                                                                                                                                   |
| _keyUp_                | string                                               | w          | Key used to move the character forward.                                                                                                                                                                                                                                                                                                       |
| _keyDown_              | string                                               | s          | Key used to move the character backward.                                                                                                                                                                                                                                                                                                      |
| _keyLeft_              | string                                               | a          | Key used to move the character left.                                                                                                                                                                                                                                                                                                          |
| _keyRight_             | string                                               | d          | Key used to move the character right.                                                                                                                                                                                                                                                                                                         |
| _startMovingDirection_ | enum (up, down, left, right)                         | down       | Defines the initial logical direction for step turns. Important for alignment in grid-based movement.                                                                                                                                                                                                                                         |
| _forwardOffsetAngle_   | number                                               | 0          | The angular offset (in degrees) that defines how much the model’s logical forward direction differs from its visual or model-space forward axis. In other words, it specifies how far the character’s or object’s “forward” (as understood by the user or game logic) is rotated relative to the model’s default orientation in the 3D scene. |

## Events

The `walk` component emits the following events on key movement interactions, so other
components can react to character movement:

| Event               | Parameters                                                                 | Description                                                      |
| ------------------- | -------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| _walk-move-start_   | `{ direction: string, speed: number, rotationSpeed?: number, targetPosition?: object }` | Emitted when the character starts moving. `direction` is one of `forward`, `backward`, `left`, `right`, or `target`. `rotationSpeed` is included for turning (`left` / `right` / `target`); `targetPosition` is included for point-and-click (`target`) movement. |
| _walk-move-stop_    | `{ direction: string }`                                                    | Emitted when movement in a given direction stops.               |
| _walk-sprint-start_ | `{ speed: number }`                                                        | Emitted when sprinting begins. Returns the sprint speed.        |
| _walk-sprint-stop_  | -                                                                          | Emitted when sprinting ends.                                    |

::: tip Note
You can listen to these events to drive animations, sounds, or UI from character movement.

```js
el.addEventListener("walk-move-start", (event) => {
  console.log(event.detail.direction, event.detail.speed);
});
```
:::
