---
title: Textbox
---

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import ComponentExample from "../vue/ComponentExample.vue";

const renderScene = ref(false);

onMounted(async () => {
  try {
    await import("spatial-design-system/primitives/ar-textbox");
    renderScene.value = true;
  } catch (e) {
    console.error(e);
  }
});
</script>

# {{ $frontmatter.title }}

Textbox lets the user write a text, for example in forms and search bars. A click activates it and shows a virtual keyboard. A click elsewhere closes the keyboard.

## Example

Below is an example of the textbox component.

<ComponentExample :fixed="true">

<template #output v-if="renderScene">
<sds-textbox
    position="0 1.6 -3"
    label="Label"
    size="extra-large">
</sds-textbox>
</template>

<template #code>

```js
import 'spatial-design-system/primitives/ar-textbox.js';
```

```html
<sds-textbox
  position="0 1.6 -3"
  label="Label"
  size="extra-large"
></sds-textbox>
```

</template>

</ComponentExample>

## Props

| Property            | Type                                     | Default   | Description                                                                                         |
| ------------------- | ---------------------------------------- | --------- | --------------------------------------------------------------------------------------------------- |
| _visible_           | boolean                                  | `true`    | Controls the textbox's visibility. When `true`, the textbox is visible; when `false`, it is hidden. |
| _size_              | enum (small, medium, large, extra-large) | `medium`  | Sets the textbox's size, adjusting padding, font size, and layout compactness accordingly.          |
| _position_          | number[]                                 | `0 0 0`   | Specifies the textbox's position.                                                                   |
| _primary_           | string (blue, #fff)                      | `""`      | Color of the border and the cursor of the activated textbox. If empty, it is chosen by the `variant`. |
| _variant_           | enum (light, dark)                       | `""`      | Color scheme of the textbox and its keyboard. If empty, it is light.                                |
| _isactivated_       | boolean                                  | `false`   | Whether the textbox is activated, so the keyboard is shown.                                         |
| _bordercolor_       | string                                   | `""`      | Color of the border of the activated textbox. If empty, `primary` is used.                          |
| _textcolor_         | string                                   | `""`      | Color of the text. If empty, it is black, or white in the dark variant.                             |
| _label_             | string                                   | `""`      | Text shown while the textbox is empty.                                                              |
| _width_             | number                                   | `0`       | Width in metres. If `0`, it is given by the `size`. A longer text is scrolled.                      |
| _font_              | string                                   | `""`      | URL of a font (ttf, otf or woff), for example to support other alphabets.                           |
| _keyboardplacement_ | enum (user, textbox)                     | `user`    | `user` shows the keyboard in front of the user, `textbox` shows it below the textbox.               |
| _keyboarddistance_  | number                                   | `0`       | Distance of the keyboard from the user in metres, for `keyboardplacement="user"`. If `0`, it is 0.3 m, and 0.6 m with controllers, because they could not point at a closer one. |
| _usesystemkeyboard_ | boolean                                  | `false`   | Uses the keyboard of the headset, if it is supported.                                               |

## Keyboard

By default, the keyboard is close to the user, so it can be used by a finger, and it has the same size for any distance of the textbox:

- **On a phone or a computer** it stays at the bottom of the screen.
- **In a headset** it is below the eyes and stays still while you write. It moves to you when you turn or walk away.

With `keyboardplacement="textbox"`, it is in the scene below the textbox.

## Events

The textbox component emits the following events when interacted with:

| Event                  | Parameters                            | Description                                                      |
| ---------------------- | ------------------------------------- | ---------------------------------------------------------------- |
| _is-textbox-activated_ | `{ isActivated: boolean, id: string }`| Emitted when the textbox is activated and when it is deactivated. Returns the activation state and the textbox `id`. |
| _text-changed_         | `{ value: string }`                   | Emitted whenever the text content changes. Returns the current text value. |

::: tip Note
You can listen to the `text-changed` event to react whenever the textbox value changes.

```js
el.addEventListener("text-changed", (event) => {
  console.log(event.detail.value);
});
```
:::

## Limitations

- The use of the system keyboard is partially limited — when you enter text and then try to edit it, the existing textbox value gets overwritten with the new input (according to the [official documentation](https://developers.meta.com/horizon/documentation/web/webxr-keyboard/#webxr-system-keyboard-limitations)).
