---
title: jump
---

<script setup>
import GameExample from "../vue/GameExample.vue";
import jump from "./examples/jump.html?raw";
import jumpFull from "./examples/jump-full.html?raw";
</script>

# {{ $frontmatter.title }}

The `jump` component lets a character jump. Use it together with [walk](/game-components/walk): the character can jump while standing or walking, and can be controlled in the air.

## Import

[Set up the project](/game-components/setup) first. `setup.js` must be the first import.

```js
import "spatial-design-system/components/game/setup.js";
import "spatial-design-system/components/game/walk.js";
import "spatial-design-system/components/game/jump.js";
import "spatial-design-system/components/game/gameview.js";
```

## Example

<GameExample :code="jump" image="jump" controls="Use W, A, S, D to move and Space to jump. Try to jump on the red block." />

<<< ./examples/jump.html

The character has two parts, see [Parent and child](/game-components/setup#parent-and-child).

## How it works

- The character jumps only when it stands on something: the ground, another object, or a slope up to 60°. It cannot jump again in the air.
- _height_ is the real height of the jump in metres. The speed is calculated from it and from the gravity of the scene.
- The animation is played once and its speed is adapted to the duration of the jump. After the landing, the character continues with the animation of `walk`. If the model has no such animation, the jump works without it.

## Example with all properties

<GameExample :code="jumpFull" image="jump-full" controls="Use W, A, S, D to move, Shift to sprint and J to jump." />

::: details Show the code
<<< ./examples/jump-full.html
:::

## Jump from code

Emit the `jump` event on the character, for example from a button on devices without a keyboard:

```js
document.querySelector("#jump-button").addEventListener("click", () => {
  document.querySelector("#player").emit("jump", {}, false);
});
```

## Props

| Property       | Type    | Default       | Description                                                                                      |
| -------------- | ------- | ------------- | ------------------------------------------------------------------------------------------------ |
| _keyJump_      | string  | `" "` (space) | Key used to jump.                                                                                |
| _height_       | number  | 1.5           | Height of the jump in metres.                                                                    |
| _jumpClipName_ | string  | Gallop_Jump   | Name of the animation clip played during the jump. Use `*` for any characters, e.g. `*Jump*`.    |
| _enabled_      | boolean | true          | If `false`, the character cannot jump.                                                           |

## Events

| Event        | Parameters           | Description                                 |
| ------------ | -------------------- | ------------------------------------------- |
| _jump-start_ | `{ height: number }` | Emitted when the character starts a jump.   |
| _jump-end_   | -                    | Emitted when the character lands.           |
