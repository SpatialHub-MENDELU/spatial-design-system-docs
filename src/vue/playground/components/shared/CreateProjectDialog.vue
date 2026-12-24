<script lang="ts" setup>
import Button from 'primevue/button';
import Dialog from 'primevue/dialog';
import InputText from 'primevue/inputtext';
import { defineProps, watch } from 'vue';
import { ProjectType } from '../../types/projectType';
import { createProjectData } from '../../data/create-project';
import { IPropsCreateProjectDialog } from '../../types/props';
import { initCreateProjectDialogState } from '../../states/CreateProjectDialogState';

const props = defineProps<IPropsCreateProjectDialog>();
const state = initCreateProjectDialogState

watch(
  () => props.visible,
  (newValue) => {
    if (newValue) {
      state.error = null;
      state.name = '';
    }
  }
);

const submitForm = () => {
  if (state.projectType) {
    props.createProject(state.projectType, state.name);
  } else {
    state.error = 'Please select a project type to proceed.';
  }
};

const updateProjectType = (projectType: ProjectType) => {
  state.projectType = projectType;
};
</script>

<template>
  <Dialog
    :visible="visible"
    modal
    dismissableMask
    @update:visible="() => closeDialog()"
    header="Create new project"
    :style="{ width: '25rem' }"
  >
    <form @submit.prevent="submitForm">
      <label for="projectName" class="block mb-2">Name</label>
      <InputText
        id="projectName"
        v-model="state.name"
        placeholder="My project"
        maxlength="60"
        autocomplete="off"
        class="w-full mb-6"
      />

      <span class="block mb-2">Technology</span>
      <div class="flex gap-4">
        <button
          type="button"
          class="flex items-center gap-4 flex-col p-2 rounded-md border-2 cursor-pointer md:w-36 md:h-36 w-28 h-28 justify-center duration-300"
          v-for="(item, index) of createProjectData"
          :class="
            state.projectType === item.projectType
              ? 'primaryBg'
              : 'border-border-color'
          "
          :aria-pressed="state.projectType === item.projectType"
          :key="index"
          @click="updateProjectType(item.projectType)"
        >
          <i class="text-[32px] text-primary" :class="item.icon" />
          <span class="md:text-[16px] text-[15px]">{{ item.text }}</span>
        </button>
      </div>

      <p class="text-red lg:text-[15px] text-[14px] mt-4 min-h-6" role="alert">{{ state.error }}</p>
      <div class="flex justify-end gap-2">
        <Button
          type="button"
          label="Close"
          severity="secondary"
          @click="closeDialog"
          class="bg-grey"
        />
        <Button type="submit" label="Create" class="bg-primary" />
      </div>
    </form>
  </Dialog>
</template>
