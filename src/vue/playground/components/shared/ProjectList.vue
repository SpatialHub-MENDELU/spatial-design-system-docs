<script setup lang="ts">
import { inject, nextTick, ref } from 'vue';
import { useConfirm } from 'primevue/useconfirm';
import { IProject } from '../../types/project';
import { ProjectService } from '../../services/projectService';
import { createProjectData } from '../../data/create-project';

defineProps<{ disabled: boolean }>();
const emit = defineEmits<{
  open: [project: IProject];
  rename: [project: IProject, name: string];
  remove: [project: IProject];
}>();

const confirm = useConfirm();
const projectService = inject<ProjectService>('projectService')!;
const renamedId = ref<string | null>(null);
const name = ref('');

const getType = (project: IProject) =>
  createProjectData.find(({ projectType }) => projectType === project.type);
const formatDate = (time: number) =>
  new Date(time).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });

const startRenaming = async (project: IProject) => {
  renamedId.value = project.id;
  name.value = project.name;
  await nextTick();
  document.getElementById(`rename-${project.id}`)?.focus();
};

const finishRenaming = (project: IProject) => {
  // Enter also causes blur
  if (renamedId.value !== project.id) return;
  renamedId.value = null;
  if (name.value.trim() && name.value.trim() !== project.name) emit('rename', project, name.value);
};

const removeProject = (project: IProject) => {
  confirm.require({
    header: 'Delete project',
    message: `Delete the project "${project.name}" from this browser? It cannot be restored.`,
    icon: 'pi pi-exclamation-triangle',
    acceptLabel: 'Delete',
    rejectLabel: 'Cancel',
    acceptClass: 'p-button-danger',
    rejectClass: 'p-button-secondary',
    accept: () => emit('remove', project),
  });
};
</script>

<template>
  <section v-if="projectService.state.projects.length > 0" class="w-full mt-4">
    <h2 class="font-bold text-[20px] mb-2 text-left">Your projects</h2>
    <ul class="w-full border-t border-border-color">
      <li
        v-for="project in projectService.state.projects"
        :key="project.id"
        class="flex items-center gap-3 border-b border-border-color py-2"
      >
        <i class="text-primary text-[20px] w-6 text-center" :class="getType(project)?.icon" :title="getType(project)?.text" />
        <input
          v-if="renamedId === project.id"
          :id="`rename-${project.id}`"
          v-model="name"
          maxlength="60"
          aria-label="Name of the project"
          class="flex-1 min-w-0 border border-primary rounded px-2 py-1"
          @keydown.enter="finishRenaming(project)"
          @keydown.esc="renamedId = null"
          @blur="finishRenaming(project)"
        />
        <button
          v-else
          class="flex-1 min-w-0 text-left font-semibold truncate hover:text-primary disabled:opacity-50"
          :disabled="disabled"
          @click="emit('open', project)"
        >
          {{ project.name }}
        </button>
        <span class="text-grey text-[14px] whitespace-nowrap md:inline hidden">{{ formatDate(project.updatedAt) }}</span>
        <button :aria-label="`Rename ${project.name}`" title="Rename" class="p-2" @click="startRenaming(project)">
          <i class="pi pi-pencil" />
        </button>
        <button :aria-label="`Delete ${project.name}`" title="Delete" class="p-2" @click="removeProject(project)">
          <i class="pi pi-trash" />
        </button>
      </li>
    </ul>
  </section>
</template>
