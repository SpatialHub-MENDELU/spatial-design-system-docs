<script setup lang="ts">
import { inject, onMounted, ref } from 'vue';
import Image from 'primevue/image';
import CreateProjectDialog from './CreateProjectDialog.vue';
import ProjectList from './ProjectList.vue';
import { ProjectType } from '../../types/projectType';
import { IProjectFile } from '../../types/project';
import { ProjectService } from '../../services/projectService';
import { initWelcomeBannerState } from '../../states/WelcomeBannerState';
import { getMissingSupport, isChromium } from '../../utils/BrowserSupport';
import { readFolder, readZip } from '../../utils/ProjectImport';

const projectService = inject<ProjectService>('projectService')!;
const state = initWelcomeBannerState

const folderInput = ref<HTMLInputElement | null>(null);
const zipInput = ref<HTMLInputElement | null>(null);
const error = ref('');
const isBusy = ref(false);
const missingSupport = ref<string | null>(null);
const showBrowserNote = ref(false);

onMounted(() => {
  missingSupport.value = getMissingSupport();
  showBrowserNote.value = !isChromium();
  run(() => projectService.loadList(), 'The saved projects cannot be read');
});

const run = async (action: () => Promise<void>, message: string) => {
  error.value = '';
  isBusy.value = true;
  try {
    await action();
  } catch (e) {
    console.error(e);
    error.value = `${message}. ${e.message ?? ''}`;
  } finally {
    isBusy.value = false;
  }
};

const closeDialog = () => {
  state.dialogIsVisible = false;
};

const createProject = (type: ProjectType, name: string) => {
  closeDialog();
  run(() => projectService.create(type, name), 'The project was not created');
};

const importProject = (event: Event, read: (files: File[]) => Promise<IProjectFile[]>) => {
  const input = event.target as HTMLInputElement;
  const files = Array.from(input.files ?? []);
  // The same files can be selected again
  input.value = '';
  if (files.length === 0) return;

  const name = files[0].webkitRelativePath.split('/')[0] || files[0].name.replace(/\.zip$/i, '');
  run(async () => projectService.import(name, await read(files)), 'The project was not imported');
};
</script>

<template>
  <div class="main-content h-full overflow-y-auto">
    <div class="lg:p-16 px-0 py-8 w-full flex items-start gap-16">
      <div class="flex items-start justify-center flex-col lg:gap-y-4 gap-y-2 w-full max-w-[48rem]">
        <h1
          class="font-bold mb-2 lg:text-[36px] md:text-[30px] text-[24px] leading-tight text-left"
        >
          Spatial Design System Playground
        </h1>
        <p class="md:text-[17px] text-[16px] mb-4 text-left">
          Create AR/VR experiences with our components in&nbsp;your browser.
          Your projects are saved in&nbsp;this browser after each change.
        </p>

        <p
          v-if="missingSupport"
          class="border border-red bg-red/25 rounded px-4 py-3 mb-4 text-left"
          role="alert"
        >
          <strong>Projects cannot be run here.</strong> {{ missingSupport }}
          Try the latest Chrome or Edge, or
          <a class="underline" href="/getting-started/installation#start-from-a-template">run a template on your computer</a>.
        </p>
        <p
          v-else-if="showBrowserNote"
          class="border border-border-color rounded px-4 py-3 mb-4 text-left"
        >
          Firefox and Safari support running projects only experimentally. If a project does not
          start, use Chrome, Edge or another Chromium-based browser. You can move a project there
          by downloading and importing it.
        </p>

        <div class="flex flex-wrap gap-3 mb-2">
          <button
            @click="state.dialogIsVisible = true"
            :disabled="isBusy || !!missingSupport"
            class="px-5 py-2.5 bg-primary hover:bg-tertiary text-white rounded-lg font-semibold transition duration-300 disabled:opacity-50"
          >
            New project
          </button>
          <button
            @click="folderInput?.click()"
            :disabled="isBusy || !!missingSupport"
            class="px-5 py-2.5 border border-primary text-primary rounded-lg font-semibold disabled:opacity-50"
          >
            Import folder
          </button>
          <button
            @click="zipInput?.click()"
            :disabled="isBusy || !!missingSupport"
            class="px-5 py-2.5 border border-primary text-primary rounded-lg font-semibold disabled:opacity-50"
          >
            Import .zip
          </button>
        </div>
        <input
          ref="folderInput"
          type="file"
          webkitdirectory
          class="hidden"
          aria-label="Folder of a project"
          @change="importProject($event, readFolder)"
        />
        <input
          ref="zipInput"
          type="file"
          accept=".zip"
          class="hidden"
          aria-label="Zip file of a project"
          @change="importProject($event, ([file]) => readZip(file))"
        />

        <p v-if="error" class="text-red text-left" role="alert">{{ error }}</p>

        <ProjectList
          :disabled="isBusy || !!missingSupport"
          @open="(project) => run(() => projectService.open(project), 'The project was not opened')"
          @rename="(project, name) => run(() => projectService.rename(project, name), 'The project was not renamed')"
          @remove="(project) => run(() => projectService.remove(project), 'The project was not deleted')"
        />
      </div>

      <Image
        src="/spatial-design-system-logo-dark.png"
        alt="Spatial Design System - logo"
        class="xl:block hidden"
      />
    </div>
  </div>

  <CreateProjectDialog
    :visible="state.dialogIsVisible"
    :close-dialog="closeDialog"
    :create-project="createProject"
  />
</template>
