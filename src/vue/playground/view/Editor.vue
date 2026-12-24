<script setup lang="ts">
import { reactive, computed, inject, onMounted, onBeforeUnmount, ref, watch } from 'vue';
import { ILoading } from '../types/loading';
import Sidebar from '../components/shared/Sidebar.vue';
import RightBar from '../components/shared/RightBar.vue';
import WelcomeBanner from '../components/shared/WelcomeBanner.vue';
import { useStore } from 'vuex';
import FileTree from '../components/editor/files/FileTree.vue';
import PlaygroundEditor from '../components/editor/PlaygroundEditor.vue';
import ConfirmDialog from 'primevue/confirmdialog';
import { useRouter } from 'vitepress';
import EditorLoadError from '../components/editor/EditorLoadError.vue';
import { ProjectService } from '../services/projectService';
import { SaveStatus } from '../types/project';
import * as ROUTES from '../constants/routes';

const playgroundStore = useStore();
const projectType = computed(() => playgroundStore.getters.projectType);
const projectService = inject<ProjectService>('projectService')!;
const router = useRouter();

const loading = reactive<ILoading>({
  installing: true,
  running: false,
});

const errorMessage = ref<string | null>(null);

const updateShowError = (message: string) => {
  errorMessage.value = message;
};

const showProjects = () => {
  errorMessage.value = null;
  projectService.close();
};

// Changes are saved with a short delay
const handleBeforeUnload = (event: BeforeUnloadEvent) => {
  if (projectService.hasUnsavedChanges) {
    projectService.saveNow();
    event.preventDefault();
    event.returnValue = '';
  }
};

const handleVisibilityChange = () => {
  if (document.visibilityState === 'hidden') projectService.saveNow();
};

let previousBeforeRouteChange: typeof router.onBeforeRouteChange;

const handleBeforeRouteChange = async (to: string) => {
  if (!to.includes(ROUTES.EDITOR)) await projectService.close();
  return previousBeforeRouteChange?.(to);
};

onMounted(() => {
  window.addEventListener('beforeunload', handleBeforeUnload);
  document.addEventListener('visibilitychange', handleVisibilityChange);
  previousBeforeRouteChange = router.onBeforeRouteChange;
  router.onBeforeRouteChange = handleBeforeRouteChange;
});

onBeforeUnmount(() => {
  window.removeEventListener('beforeunload', handleBeforeUnload);
  document.removeEventListener('visibilitychange', handleVisibilityChange);
  router.onBeforeRouteChange = previousBeforeRouteChange;
});

const isNotSaved = ref(false);
watch(
  () => projectService.state.status,
  (status) => {
    if (status !== SaveStatus.SAVING) isNotSaved.value = status === SaveStatus.ERROR;
  }
);
</script>

<template>
  <EditorLoadError v-if="errorMessage !== null" :message="errorMessage" />

  <div
    v-else
    class="h-full flex gap-0 lg:flex-row flex-col mx-auto w-full lg:overflow-y-hidden"
  >
    <Sidebar :show-dialog="showProjects" />
    <WelcomeBanner v-if="!projectType" />

    <div class="main-content h-full editor-content" v-if="projectType">
      <p v-if="isNotSaved" class="bg-red/25 px-4 py-2 text-center" role="alert">
        The last changes were not saved in this browser. Download the project, so you do not lose it.
      </p>
      <div class="flex lg:flex-row flex-col h-full max-w-full">
        <button
          @click="showProjects"
          class="lg:hidden block px-3 py-2 bg-primary text-white rounded-lg font-semibold transition duration-300 ease-in-out mb-4 md:text-[16px] text-[15px] w-max"
        >
          Projects
        </button>
        <FileTree :loading="loading" />
        <PlaygroundEditor
          :loading="loading"
          :update-show-error="updateShowError"
        />
      </div>
    </div>

    <ConfirmDialog />
    <RightBar :show-layout-icon="true" />
  </div>
</template>
