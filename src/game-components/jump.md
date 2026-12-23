---
title: jump
---

# {{ $frontmatter.title }}

The `jump` component lets a character jump. It is designed to be used together with [walk](/game-components/walk): the character can jump while standing or walking, and can still be controlled in the air.

::: warning ⚠️ Project setup required
The `jump` component relies on A-Frame, ammo.js and the physics system, which must be loaded as UMD globals before use. Follow [Game components — Setup](/game-components/setup) to prepare a fresh project before continuing.
:::

## Import

Once the [project setup](/game-components/setup) is in place, side-effect import the component so it self-registers on `AFRAME`:

```js
import "spatial-design-system/components/game/walk.js";
import "spatial-design-system/components/game/jump.js";
```

## Example

Add `jump` to the entity with the `walk` component and the physics body. Press space to jump.

```html
<a-entity
  walk
  jump="height: 1.5; jumpClipName: Gallop_Jump"
  ammo-body="type: dynamic; angularFactor: 0 0 0; mass: 20; activationState: disableDeactivation"
  position="0 1.8 0"
>
  <a-entity gltf-model="#fox" ammo-shape="type: hull;" position="0 -1.3 0.2"></a-entity>
</a-entity>
```

## How it works

- The character jumps only when it stands on something: the ground, another object, or a slope up to 60°. It cannot jump again in the air.
- _height_ is the real height of the jump in metres. The speed is calculated from it and from the gravity of the scene.
- The animation is played once and its speed is adapted to the duration of the jump. After the landing, the character continues with the animation of `walk`. If the model has no such animation, the jump works without it.

## Jump from code

Emit the `jump` event on the character, for example from a button on devices without a keyboard:

```js
document.querySelector("#jump-button").addEventListener("click", () => {
  document.querySelector("#fox-character").emit("jump", {}, false);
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
