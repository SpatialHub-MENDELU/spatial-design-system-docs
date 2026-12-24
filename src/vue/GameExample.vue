<script lang="ts">
// Only one example runs at a time, otherwise all characters would react to the same keys
let stopRunning: (() => void) | null = null;
</script>

<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue';

// The scene is the same file which is shown as the code of the example
const props = defineProps<{
  code: string;
  image: string;
  controls: string;
  // Name of a variant, and properties which it adds to components
  variants?: Record<string, Record<string, string>>;
}>();

const MODELS: Record<string, string> = {
  '/Fox.glb': '/glb_models/game_components/fly/Fox.glb',
  '/Dragon.glb': '/glb_models/game_components/fly/Dragon.glb',
  '/Dog.glb': '/glb_models/game_components/walk/Dog.glb',
};

const container = ref<HTMLElement | null>(null);
const isLoading = ref(false);
const isRunning = ref(false);
const error = ref('');
const names = computed(() => Object.keys(props.variants ?? {}));
const variant = ref(names.value[0]);

const createScene = () => {
  const template = document.createElement('template');
  template.innerHTML = Object.entries(MODELS).reduce(
    (code, [name, path]) => code.replaceAll(`"${name}"`, `"${path}"`),
    props.code
  );
  const scene = template.content.querySelector('a-scene')!;
  scene.setAttribute('embedded', '');

  Object.entries(props.variants?.[variant.value] ?? {}).forEach(([component, properties]) => {
    const entity = template.content.querySelector(`[${component}]`)!;
    entity.setAttribute(component, `${entity.getAttribute(component)}; ${properties}`);
  });
  container.value!.innerHTML = template.innerHTML;
};

const start = async () => {
  if (isLoading.value) return;
  stopRunning?.();
  isLoading.value = true;
  error.value = '';
  try {
    // It must be the first one
    await import('spatial-design-system/components/game/setup.js');
    await Promise.all([
      import('spatial-design-system/components/game/walk.js'),
      import('spatial-design-system/components/game/jump.js'),
      import('spatial-design-system/components/game/fly.js'),
      import('spatial-design-system/components/game/npcWalk.js'),
      import('spatial-design-system/components/game/gameview.js'),
    ]);
    // The page could be left meanwhile
    if (!container.value) return;
    stopRunning?.();
    createScene();
    isRunning.value = true;
    stopRunning = stop;
    window.addEventListener('keydown', preventScrolling);
  } catch (e) {
    console.error(e);
    error.value = 'The example did not start.';
  } finally {
    isLoading.value = false;
  }
};

const stop = () => {
  if (stopRunning === stop) stopRunning = null;
  window.removeEventListener('keydown', preventScrolling);
  if (container.value) container.value.innerHTML = '';
  isRunning.value = false;
};

// Space and arrows control the character
const preventScrolling = (event: KeyboardEvent) => {
  const target = event.target as HTMLElement;
  if (target.closest?.('input, textarea, button, a, [contenteditable]')) return;
  if (event.key === ' ' || event.key.startsWith('Arrow')) event.preventDefault();
};

const selectVariant = (event: MouseEvent, name: string) => {
  variant.value = name;
  // Keys must control the character, not the button
  (event.currentTarget as HTMLElement).blur();
  start();
};

const play = (event: MouseEvent) => {
  (event.currentTarget as HTMLElement).blur();
  start();
};

onUnmounted(stop);
</script>

<template>
  <div class="game-example">
    <div v-if="names.length" class="game-example__variants">
      <button
        v-for="name in names"
        :key="name"
        type="button"
        :aria-pressed="name === variant"
        @click="selectVariant($event, name)"
      >
        {{ name }}
      </button>
    </div>
    <div class="game-example__scene">
      <div ref="container" class="game-example__container"></div>
      <button v-if="!isRunning" type="button" class="game-example__play" :disabled="isLoading" @click="play">
        <img :src="`/game_images/examples/${image}.jpg`" alt="" loading="lazy" />
        <span>{{ isLoading ? 'Loading…' : '▶ Play' }}</span>
      </button>
      <button v-else type="button" class="game-example__stop" @click="stop">Stop</button>
    </div>
    <p class="game-example__controls">
      {{ controls }}
      <template v-for="(properties, component) in variants?.[variant]" :key="component">
        <br />Added to <code>{{ component }}</code>: <code>{{ properties }}</code>
      </template>
    </p>
    <p v-if="error" role="alert">{{ error }}</p>
  </div>
</template>

<style scoped>
.game-example {
  margin: 1.5rem 0;
}

.game-example__variants {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.game-example__variants button {
  padding: 0.25rem 0.75rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  font-size: 0.875rem;
}

.game-example__variants button[aria-pressed='true'] {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.game-example__scene {
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
}

.game-example__container,
.game-example__container :deep(a-scene),
.game-example__play {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.game-example__play img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.game-example__play span,
.game-example__stop {
  padding: 0.5rem 1.25rem;
  border-radius: 8px;
  background: rgb(0 0 0 / 70%);
  color: white;
  font-weight: 600;
}

.game-example__play span {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.game-example__stop {
  position: absolute;
  z-index: 10;
  top: 0.5rem;
  right: 0.5rem;
  padding: 0.25rem 0.75rem;
}

.game-example__controls {
  margin: 0.5rem 0 0;
  font-size: 0.875rem;
  color: var(--vp-c-text-2);
}
</style>
