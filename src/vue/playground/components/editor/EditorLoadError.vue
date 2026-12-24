<script lang="ts" setup>
defineProps<{ message?: string }>();

const refreshPage = () => {
  window.location.reload();
};
</script>

<template>
  <div
    class="h-full w-full relative flex flex-col justify-center items-center gap-4 py-24"
    role="alert"
  >
    <div
      class="flex flex-col rounded justify-center items-center lg:gap-4 gap-3 border border-red bg-red/25 px-4 py-6 max-w-[40rem]"
    >
      <i
        class="pi pi-exclamation-triangle lg:text-[48px] text-[32px]"
        aria-hidden="true"
      ></i>
      <div>
        <strong class="font-bold lg:text-[32px] text-[24px] text-center block"
          >The project did not start.</strong
        >
        <p v-if="message" class="lg:text-[16px] text-[15px] text-center my-2">{{ message }}</p>
        <p class="lg:text-[16px] text-[15px] text-center">
          Refresh the page and try it again. If it does not help, use the latest Chrome or Edge, or
          <a class="underline" href="/getting-started/installation#start-from-a-template">run a template on your computer</a>.
        </p>
      </div>
      <button
        class="bg-red hover:bg-red/75 text-white font-semibold px-4 py-2 rounded transition"
        @click="refreshPage"
      >
        Refresh
      </button>
    </div>
  </div>
</template>
