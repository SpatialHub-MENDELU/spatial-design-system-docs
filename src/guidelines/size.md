---
title: Size
---

# {{ $frontmatter.title }}

## Risks

- Too small element may not be able to be read and interacted with, and user must approach the UI element to read it
  <span style="color: orange">(not so bad)</span>
- Too large element that it does not fit into the field of view (FOV) of the device, and the user may step back from the UI element,
  which can be dangerous <span style="color: red">(bad)</span>

<picture>
    <source srcset="../assets/guidelines/Size/Mobile.svg" media="(max-width: 576px)">
    <img src="../assets/guidelines/Size/Desktop.svg" alt="" class="do-dont-picture">
</picture>

## Guidelines

Guidelines differ based on the use case.

### Games and immersive experiences

Use cases where immersive experience is the main goal, like AR games, or where the position of user is crucial, like
an engine repair manual or an escape game:

- Text and icons are of the same size as they would be on real objects such as a TV screen or poster.
- The size is set up as an absolute fixed value in centimeters/meters
- The user must approach the UI element to read it.
- Do not set up so large to avoid the user stepping back from the UI element (dangerous).

::: tip
If the element must have fixed size but the user must be able to use it from a distance, consider hiding texts and
using only icons when the distance between the user and the UI element is greater than a threshold distance.
:::

### AR applications

However, in most applications you do not care about the user's position, and the user can be anywhere in the room.
In such use cases the element should be adaptive to the user's position and distance from the UI element.
Use one or both of the following strategies:

- Set the default size of the element to fit into the field of view (FOV) of the device -> see [fit-into-fov](/ar-vr-components/fit-into-fov.md)
- Resize the whole element based on the distance between the user and the UI element -> see [auto-scale](/ar-vr-components/auto-scale.md)

::: tip
Call fit-into-fov in the moment of spawning the element or anytime you want to ensure that the element fits into the FOV.
Combine fit-into-fov with auto-scale to ensure that the element always fits into the FOV and is readable.
:::

## Specification

The size of a text in pixels does not say anything in AR/VR. What matters is how large it looks, which depends on its size and on its distance. Therefore set it in millimetres **for each metre of the distance**:

| Element                   | Recommended | Minimum |
| ------------------------- | ----------- | ------- |
| Headings                  | 50 mm       | 40 mm   |
| Longer texts (paragraphs) | 35 mm       | 25 mm   |
| Shorter texts (labels)    | 30 mm       | 20 mm   |
| Icons                     | 60 mm       | 40 mm   |

Multiply it by the distance to get the font size, for example for paragraphs:

| Distance | Font size | `font-size` in A-Frame |
| -------- | --------- | ---------------------- |
| 0.5 m    | 17.5 mm   | `0.0175`               |
| 1 m      | 35 mm     | `0.035`                |
| 2 m      | 70 mm     | `0.07`                 |
| 3 m      | 105 mm    | `0.105`                |

```html
<!-- Paragraph read from 2 metres -->
<a-troika-text position="0 1.6 -2" value="Hello" font-size="0.07"></a-troika-text>
```

::: tip
These sizes are our starting point, not a standard. Always check them in the headset or phone your users will have: its resolution, the font and its weight matter too. If the distance changes, use [auto-scale](/ar-vr-components/auto-scale).
:::

For texts on 2D panels, follow the guidelines of your platform, e.g. [Meta Horizon OS](https://developers.meta.com/horizon/design/styles_typography/), [Material Design](https://m2.material.io/design/typography/the-type-system.html) or [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/typography).

## Distance from the user

| Element                           | Distance    | Behavior |
| --------------------------------- | ----------- | -------- |
| Keyboard                          | 0.3 m, 0.6 m with controllers | In front of the user, see [textbox](/ar-vr-primitives/textbox#keyboard) |
| Windows and menus used by a finger | 0.5 m      | [billboard](/ar-vr-components/billboard) |
| Elements used by a ray or a pinch | 1–3 m       | [billboard](/ar-vr-components/billboard) and [auto-scale](/ar-vr-components/auto-scale) |
| Urgent messages, e.g. a call      | 0.5–1 m     | [follow-camera](/ar-vr-components/follow-camera), see [Follow](/guidelines/follow) |

An element which follows the user should move:

- **without a delay on a phone**, because it would shake on the screen,
- **with a delay in a headset**, because an element fixed to the head is unpleasant and hard to hit.
