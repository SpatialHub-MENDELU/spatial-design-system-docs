---
title: Setup
---

<script setup>
import GameExample from "../vue/GameExample.vue";
import walk from "./examples/walk.html?raw";
</script>

# {{ $frontmatter.title }}

The game components (`walk`, `jump`, `fly`, `npc-walk` and `game-view`) need a physics engine and animations of models. This page shows how to prepare a project for them.

## Start from the template

The easiest way is our template of a game. It has a character which walks and jumps:

```bash
npx degit SpatialHub-MENDELU/spatial-design-system-docs/src/public/templates/games my-game
cd my-game
npm install
npm run dev
```

You can also try it without installing anything in our [playground](/playground/editor): choose **New project** and **Game**.

## Add it to your project

1. Install the library with A-Frame and its physics:

```bash
npm install spatial-design-system aframe @c-frame/aframe-physics-system
```

2. Import `setup.js` before all other components. It prepares A-Frame, the physics engine [ammo.js](https://github.com/MozillaReality/ammo.js) and animations of models from [aframe-extras](https://github.com/c-frame/aframe-extras):

```js
import "spatial-design-system/components/game/setup.js";
import "spatial-design-system/components/game/walk.js";
import "spatial-design-system/components/game/gameview.js";
```

3. Turn on the physics in the scene:

```html
<a-scene physics="driver: ammo">
```

::: warning
Do not load A-Frame, ammo.js, aframe-extras or aframe-physics-system by `<script>` tags from a CDN as well. They would be in the page twice, and it ends with errors such as `NotSupportedError: <a-node>`. It was the recommended way in the version 1.
:::

## First game

Download [Fox.glb](/glb_models/game_components/fly/Fox.glb){download} to the folder `public` of your project and put this scene to the page:

<GameExample :code="walk" image="walk" controls="Use W, A, S, D to move." />

<<< ./examples/walk.html

Other examples use also [Dragon.glb](/glb_models/game_components/fly/Dragon.glb){download} and [Dog.glb](/glb_models/game_components/walk/Dog.glb){download}. Their authors are listed in [Credits](/game-components/credits).

## Parent and child

A character consists of two entities. The movement and physics are separated from the look, so you can adjust the position, size and rotation of the model without changing how the character moves.

**The parent** has the component for movement and the body of the character:

- `ammo-body="type: dynamic"` – gravity and collisions affect it.
- `angularFactor: 0 0 0` – it does not fall over or roll.
- `activationState: disableDeactivation` – the physics does not turn it off when it stands still.
- `mass` – its weight, important for collisions with other objects.
- `id` – for the camera, see `target` in [game-view](/game-components/game-view).

**The child** has the model and its shape for collisions:

- `ammo-shape="type: hull"` – the shape is created around the model.
- `position` – move the model, so its center is in the parent and its feet touch the ground.

## forwardOffsetAngle

Models are not always oriented in the same way. If your character walks or flies sideways or backward, set `forwardOffsetAngle` of `walk` or `fly` to the angle between the front of the model and the direction of its movement. For example, use `180` if the character moves backward, and `90` or `-90` if it moves sideways.

```html
<a-entity walk="forwardOffsetAngle: 180"></a-entity>
```

The camera uses this angle too, so it stays behind the character.

## Troubleshooting

- **The character does not move or falls through the ground.** Check `physics="driver: ammo"` in `<a-scene>`, and `ammo-body` with `ammo-shape` on the ground.
- **I want to see the shapes for collisions.** Use `physics="driver: ammo; debug: true"`.
- **The model is not animated.** Names of animations are different in each model. Open the model for example in the [glTF Viewer](https://gltf-viewer.donmccurdy.com/) and set the names, e.g. `walkClipName`.

## Next steps

- [walk](/game-components/walk) – character controlled by the player
- [jump](/game-components/jump) – jumping of a walking character
- [fly](/game-components/fly) – flying character
- [npc-walk](/game-components/npc-walk) – characters which are not controlled by the player
- [game-view](/game-components/game-view) – camera
