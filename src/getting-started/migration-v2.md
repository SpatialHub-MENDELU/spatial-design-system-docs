---
title: Migration to 2.0
---

# {{ $frontmatter.title }}

Version 2.0 has one interaction for a mouse, a touchscreen, controllers and hands. The components for single devices were removed, and there is no backward compatibility.

## What to do

**1. Rename the elements.** Replace `a-ar-` with `sds-` in the whole project, e.g. `<a-ar-button>` with `<sds-button>`. The paths of the files stay, e.g. `primitives/ar-button.js`. In Vue, [mark them as custom elements](/getting-started/installation#names-of-elements).

**2. Replace the mouse raycaster and `touch-raycaster`** with `interaction` on the scene:

```html
<!-- 1.x -->
<a-scene touch-raycaster>
  <a-entity raycaster="objects: .clickable" cursor="rayOrigin: mouse"></a-entity>
</a-scene>

<!-- 2.0 -->
<a-scene interaction></a-scene>
```

```js
import "spatial-design-system/components/interaction.js";
```

If you keep the old `cursor`, elements are clicked twice.

**3. Replace the components of the elements** and their imports by the tables below. UI elements do not need any of them to be clickable.

**4. Rename the events** that you listen to.

**5. Rename the class of floors** for teleporting from `interactive` to `teleportable`.

## Components

| 1.x                                             | 2.0                                                                               |
| ----------------------------------------------- | --------------------------------------------------------------------------------- |
| `touch-raycaster`                               | [interaction](/ar-vr-components/interaction) on the scene                         |
| `finger-touch`                                  | nothing on UI elements, [clickable](/ar-vr-components/clickable) on others        |
| `vr-interactive`                                | [clickable](/ar-vr-components/clickable) and [hoverable](/ar-vr-components/hoverable) |
| `hands-hoverable`                               | [hoverable](/ar-vr-components/hoverable)                                          |
| `grabbable`                                     | [draggable](/ar-vr-components/draggable)                                          |
| `hand-grabbable-controls`                       | nothing, `hands` is enough                                                        |
| `controller-attach="hand: left"`                | [attach-to](/ar-vr-components/attach-to)`="side: left"`                           |

### Files

| 1.x                                              | 2.0                                                        |
| ------------------------------------------------ | ---------------------------------------------------------- |
| `components/ar/touch-raycaster.js`               | `components/interaction.js`                                |
| `components/finger-touch.js`                     | `components/clickable.js`                                  |
| `components/vrinteractive.js`                    | `components/clickable.js`, `components/hoverable.js`       |
| `components/hands-hoverable.js`                  | `components/hoverable.js`                                  |
| `components/ar/hand-grabbable-controls.js`       | removed                                                    |
| `components/controllerAttach.js`                 | `components/attachTo.js`                                   |

### Properties

| 1.x                                                    | 2.0                                          |
| ------------------------------------------------------ | -------------------------------------------- |
| `vr-interactive`: `enabledButtons`                     | `clickable`: `buttons`                       |
| `vr-interactive`: `clickAnimation`                     | `clickable`: `pressAnimation`                |
| `vr-interactive`: `scaleOnClick`                       | `clickable`: `pressScale`                    |
| `vr-interactive`: `highlightColor`                     | `hoverable`: `color`                         |
| `vr-interactive`: `highlightOpacity`                   | `hoverable`: `opacity`                       |
| `vr-interactive`: `highlightEnabled: false`            | leave out `hoverable`                        |
| `vr-interactive`: `borderWidth`                        | removed, the highlight is a box, not an outline |
| `hands-hoverable`: `hoverColor`                        | `hoverable`: `color`                         |
| `hands-hoverable`: `overlaySizeRatio`                  | `hoverable`: `padding`                       |
| `hands-hoverable`: `useOverlayGeometry`, `useWireframe` | removed                                     |
| `sds-menu`: `clickable`                                | `showselection`                              |
| `controller-teleport`: `interactionClass` was `interactive` by default | it is `teleportable` by default |

## Events

| 1.x                                                         | 2.0                                                         |
| ----------------------------------------------------------- | ----------------------------------------------------------- |
| `triggerdown`, `gripdown`, … on an element                  | `press-started` with `detail.button`                        |
| `triggerup`, `gripup`, … on an element                      | `press-ended` with `detail.button`                          |
| `click-ended`                                               | `press-ended`                                               |
| `hand-hover-started`, `hand-hover-ended`                    | `hover-started`, `hover-ended`                              |
| `mouseenter`, `mouseleave`                                  | `hover-started`, `hover-ended`                              |
| `grabstarted`, `grabended` on the hand                      | `drag-started`, `drag-ended` on the element                 |
| `hand-pinch-started`, `hand-pinch-moved`, `hand-pinch-ended` on `document` | events of the elements, or `pinchstarted`, `pinchmoved`, `pinchended` of A-Frame on the scene |
| `controller-triggerdown`, `controller-move`, `controller-triggerup` on `document` | events of the elements, or `triggerdown` and `triggerup` of A-Frame on the scene |

The events `stretch-started`, `stretch-moved` and `stretch-ended` stay, but their data changed to the [common detail](/ar-vr-components/interaction#event-detail):

| 1.x                                    | 2.0                |
| -------------------------------------- | ------------------ |
| `handOrController`                     | `sourceEl`         |
| `intersectionPoint`, `currentPoint`    | `point`            |
| `newScale`, `finalScale`               | `scale`            |
| `pinchState`                           | removed            |

## Classes

| 1.x                                     | 2.0                                      |
| --------------------------------------- | ---------------------------------------- |
| `interactive`, `interactable`           | `clickable`                              |
| `interactive` on a floor                | `teleportable`                           |

## Changed behavior

- A controller clicks when the trigger is **released**, like a mouse. Before, it clicked when the trigger was pressed. Moving away cancels the click.
- Only the **trigger** clicks. Add other buttons by `clickable="buttons: trigger, grip"`.
- A pinch **clicks distant elements**.
- Elements react to controllers and fingers **without any component**, if they are UI elements. Use `clickable="enabled: false"` where you do not want it.
- `stretchable` no longer adds `obb-collider`. Add it yourself if you listen to `obbcollisionstarted`.
- [attach-to](/ar-vr-components/attach-to) hides the element when nothing is tracked.
- The ray of a controller points where the device points, as in its own menus. Before, it pointed higher.
- `controller-teleport` has `cameraHeight` 0 by default, so the user keeps their height. Before, it was 1.
- `super-hands` cannot be used together with our library.
- [flexbox](/ar-vr-components/flexbox) uses the real size of our components, texts and models. If you compensated for wrong sizes by margins or gaps, remove it.

### Textbox

- The keyboard is in front of the user. Use `keyboardplacement="textbox"` to have it below the textbox as before.
- `primary` is the color of the border and the cursor only. Use `variant` for the background and `textcolor` for the text.
- `isactivated="true"` works also when the textbox is created, so the keyboard is shown immediately.
- `is-textbox-activated` is sent also when the textbox is deactivated, check `detail.isActivated`.

### Game components

- A-Frame, ammo.js, aframe-extras and aframe-physics-system are not loaded by `<script>` tags from a CDN. Remove the tags, install `@c-frame/aframe-physics-system` and import `components/game/setup.js` before other game components, see [Setup](/game-components/setup#add-it-to-your-project).
- `game-view="type: fixed"` places the camera exactly to `position`. Before, `height` (5) and `distance` (5) were added to it.
- `walk` with `targetWalk` reacts only to clicks into the scene, and not to clicks on the sky.
- `walk-sprint-stop` is sent only once after a sprint, not after each released key.
- Zoom of `game-view` works only with the cursor over the scene.

## New in 2.0

- [controller-movement](/ar-vr-components/controller-movement#flying) can fly up and down with `fly: true`.
- [jump](/game-components/jump) lets game characters jump.
- [Autocompletion](/getting-started/installation#autocompletion-in-your-editor) of our elements in editors.
