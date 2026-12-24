import { nextTick, reactive } from 'vue';
import playgroundStore from '../stores/PlaygroundStore';
import { IProject, IProjectFile, SaveStatus } from '../types/project';
import { ProjectType } from '../types/projectType';
import { getProjectType, removeRootFolder } from '../utils/ProjectImport';
import { ProjectStorageService } from './projectStorageService';
import { WebContainerService } from './webContainersService';

const SAVE_DELAY = 800; // ms after the last change

// The projects of the editor: they are saved in the browser after each change
export class ProjectService {
  private storage = new ProjectStorageService();
  private files: IProjectFile[] = [];
  private saveTimer: ReturnType<typeof setTimeout> | null = null;
  private saving: Promise<void> = Promise.resolve();

  public state = reactive<{
    projects: IProject[];
    current: IProject | null;
    status: SaveStatus;
  }>({
    projects: [],
    current: null,
    status: SaveStatus.SAVED,
  });

  constructor(private webContainersService: WebContainerService) {}

  public async loadList() {
    this.state.projects = await this.storage.list();
  }

  public async create(type: ProjectType, name: string) {
    const files = await this.webContainersService.loadTemplate(type);
    await this.add(name, type, files);
  }

  public async import(name: string, importedFiles: IProjectFile[]) {
    const files = removeRootFolder(importedFiles);
    await this.add(name, getProjectType(files), files);
  }

  private async add(name: string, type: ProjectType, files: IProjectFile[]) {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const project = { id, name: name.trim() || 'Untitled project', type, updatedAt: Date.now() };
    await this.storage.save(project, files);
    await this.show(project, files);
  }

  public async open(project: IProject) {
    await this.show(project, await this.storage.getFiles(project.id));
  }

  private async show(project: IProject, files: IProjectFile[]) {
    await this.close();
    // The editor is created again for each project
    await nextTick();
    this.files = files;
    this.state.current = { ...project };
    this.state.status = SaveStatus.SAVED;
    playgroundStore.commit('updateProjectType', project.type);
  }

  // Called by the editor after it is shown. Returns false if the project was closed meanwhile.
  public async run(): Promise<boolean> {
    const { current } = this.state;
    if (!current) return false;
    const isCurrent = () => this.state.current?.id === current.id;
    try {
      await this.webContainersService.startProject(this.files);
    } catch (error) {
      if (!isCurrent()) return false;
      throw error;
    }
    // Only now, a half-written project must not be saved
    if (isCurrent()) this.webContainersService.onChange = () => this.scheduleSave();
    return isCurrent();
  }

  public async close() {
    await this.saveNow();
    this.webContainersService.onChange = null;
    // Before the list is shown again
    await this.loadList().catch((error) => console.error(error));
    this.state.current = null;
    this.files = [];
    playgroundStore.commit('updateProjectType', null);
    playgroundStore.commit('setOpenedFiles', []);
    playgroundStore.commit('updateCurrentFileContent', null);
    playgroundStore.commit('updateCurrentFilePath', '');
    playgroundStore.commit('updateFoldersLoading', true);
  }

  public async rename(project: IProject, name: string) {
    if (!name.trim()) return;
    await this.storage.save({ ...project, name: name.trim() });
    await this.loadList();
  }

  public async remove(project: IProject) {
    await this.storage.remove(project.id);
    await this.loadList();
  }

  public get hasUnsavedChanges() {
    return !!this.state.current && this.state.status !== SaveStatus.SAVED;
  }

  private scheduleSave() {
    this.state.status = SaveStatus.SAVING;
    if (this.saveTimer) clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(() => this.saveNow(), SAVE_DELAY);
  }

  // Saves changes that wait for it, also after an unsuccessful attempt
  public async saveNow() {
    if (this.saveTimer) clearTimeout(this.saveTimer);
    this.saveTimer = null;
    // One after another, an older save must not finish later
    this.saving = this.saving.then(() => this.save());
    await this.saving;
  }

  private async save() {
    const { current } = this.state;
    if (!current || !this.hasUnsavedChanges || this.saveTimer) return;
    try {
      const files = await this.webContainersService.readAllFiles();
      current.updatedAt = Date.now();
      await this.storage.save(current, files);
      if (!this.saveTimer) this.state.status = SaveStatus.SAVED;
    } catch (error) {
      console.error('The project was not saved:', error);
      this.state.status = SaveStatus.ERROR;
    }
  }
}
