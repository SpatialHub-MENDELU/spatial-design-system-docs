import { WebContainer } from '@webcontainer/api';
import { TreeNode } from 'primevue/treenode';
import { FolderItem } from '../types/fileItem';
import { getFileIcon } from '../utils/FileExtensionsAndIcons';
import { ProjectType } from '../types/projectType';
import { getMessageHandlerCode } from '../utils/MessageHandlerCode';
import { reactive } from 'vue';
import { fetchWithTimeout } from '../utils/Fetch';
import { getMissingSupport } from '../utils/BrowserSupport';
import { isIgnored } from '../utils/ProjectImport';
import { IProjectFile } from '../types/project';

const BOOT_TIMEOUT = 60000; // ms, it can be slow outside of Chromium

const templatePaths: Record<ProjectType, string> = {
  [ProjectType.VANILLA]: '/templates/vanilla',
  [ProjectType.VUE]: '/templates/vue',
  [ProjectType.GAMES]: '/templates/games',
};

// The file which is replaced by the code of a task in lessons
const taskPaths: Record<ProjectType, string> = {
  [ProjectType.VANILLA]: 'index.html',
  [ProjectType.VUE]: 'src/App.vue',
  [ProjectType.GAMES]: 'src/main.js',
};

export class WebContainerService {
  private static instance: WebContainerService;
  private webContainerInstance: WebContainer | null = null;
  private booting: Promise<WebContainer> | null = null;
  private hasProject = false;
  private openedFiles: FolderItem[] = [];

  public state = reactive<{
    isLoading: boolean;
    previewUrl: string;
  }>({
    isLoading: false,
    previewUrl: '',
  });

  // Called after each change of files made in the editor
  public onChange: (() => void) | null = null;

  public static getInstance(): WebContainerService {
    if (!this.instance) {
      this.instance = new WebContainerService();
    }
    return this.instance;
  }

  private async init(): Promise<WebContainer> {
    const missingSupport = getMissingSupport();
    if (missingSupport) throw new Error(missingSupport);

    let timer: ReturnType<typeof setTimeout> | undefined;
    const timeout = new Promise<never>((_, reject) => {
      timer = setTimeout(
        () => reject(new Error(`It did not start in ${BOOT_TIMEOUT / 1000} seconds.`)),
        BOOT_TIMEOUT
      );
    });

    try {
      const instance = await Promise.race([WebContainer.boot(), timeout]);
      instance.on('server-ready', (_port, url) => {
        this.state.previewUrl = url;
      });
      this.webContainerInstance = instance;
      return instance;
    } catch (error) {
      throw new Error(`WebContainer booting failed: ${error.message}`);
    } finally {
      clearTimeout(timer);
    }
  }

  // Only one container can be booted at a time, so everybody waits for the same one
  public async ensureInitialized() {
    if (this.webContainerInstance) return;
    if (!this.booting) {
      this.booting = this.init().finally(() => {
        this.booting = null;
      });
    }
    await this.booting;
  }

  public async readFile(filePath: string) {
    try {
      await this.ensureInitialized();
      return await this.webContainerInstance?.fs.readFile(filePath, 'utf-8');
    } catch (error) {
      console.log(error);
    }
  }

  public async writeFile(filePath: string, content: string | Uint8Array) {
    try {
      await this.ensureInitialized();
      const folder = filePath.slice(0, filePath.lastIndexOf('/'));
      if (folder) await this.webContainerInstance?.fs.mkdir(folder, { recursive: true });
      await this.webContainerInstance?.fs.writeFile(filePath, content);
      this.onChange?.();
    } catch (error) {
      console.log(error);
    }
  }

  // All files of the project without the installed packages
  public async readAllFiles(): Promise<IProjectFile[]> {
    await this.ensureInitialized();
    const { fs } = this.webContainerInstance!;
    const files: IProjectFile[] = [];
    const readFolder = async (folder: string) => {
      const entries = await fs.readdir(folder || '/', { withFileTypes: true });
      for (const entry of entries) {
        const path = folder ? `${folder}/${entry.name}` : entry.name;
        if (isIgnored(path)) continue;
        if (entry.isDirectory()) await readFolder(path);
        else files.push({ path, content: await fs.readFile(path) });
      }
    };
    await readFolder('');
    return files;
  }

  public async createFolder(folderPath: string) {
    await this.ensureInitialized();
    await this.webContainerInstance?.fs.mkdir(folderPath, { recursive: true });
    this.onChange?.();
  }

  public async listFiles(directory: string) {
    await this.ensureInitialized();
    return await this.webContainerInstance?.fs.readdir(directory);
  }

  public async fetchFolderStructure(directory: string): Promise<any[]> {
    await this.ensureInitialized();
    const entries = await this.listFiles(directory);

    const structure = await Promise.all(
      (entries ?? []).map(async (entry) => {
        const path = `${directory}/${entry}`;
        const isDirectory = await this.checkIfDirectory(path);

        return {
          name: entry,
          type: isDirectory ? 'folder' : 'file',
          ...(isDirectory && entry !== 'node_modules'
            ? { children: await this.fetchFolderStructure(path) }
            : {}),
        };
      })
    );

    return structure;
  }

  private async checkIfDirectory(path: string): Promise<boolean> {
    await this.ensureInitialized();
    try {
      const entries = await this.webContainerInstance?.fs.readdir(path);
      return Array.isArray(entries);
    } catch (error) {
      return false;
    }
  }

  public async fetchFolderStructureInTreeNode(
    directory: string
  ): Promise<TreeNode[]> {
    const data = await this.fetchFolderStructure(directory);

    return Promise.all(
      data.map(async (folder) => {
        const currentPath = `${directory}/${folder.name}`;
        const pathWithoutLeadingSlash = currentPath.startsWith('/')
          ? currentPath.slice(1)
          : currentPath;

        const children = folder.children
          ? await this.fetchFolderStructureInTreeNode(
              `${directory}/${folder.name}`
            )
          : [];

        return {
          key: pathWithoutLeadingSlash,
          label: folder.name,
          icon: getFileIcon(folder),
          data: {
            name: folder.name,
            type: folder.type,
            path: pathWithoutLeadingSlash,
          },
          children: children,
          type: folder.type,
          parent: folder,
        } as TreeNode;
      })
    );
  }

  public async renameItem(
    oldPath: string,
    newName: string
  ): Promise<{ success: boolean; message: string }> {
    await this.ensureInitialized();

    try {
      const dirPath = oldPath.substring(0, oldPath.lastIndexOf('/'));
      const newPath = `${dirPath}/${newName}`;

      await this.webContainerInstance?.fs.rename(oldPath, newPath);
      this.onChange?.();

      return {
        success: true,
        message: `Item renamed from ${oldPath} to ${newPath}`,
      };
    } catch (error) {
      return {
        success: false,
        message: `Failed to rename item from ${oldPath} to ${newName}: ${error.message}`,
      };
    }
  }

  public async moveFile(
    oldPath: string,
    newPath: string
  ): Promise<{ success: boolean; message: string }> {
    await this.ensureInitialized();
    try {
      await this.webContainerInstance?.fs.rename(oldPath, newPath);
      this.onChange?.();

      return {
        success: true,
        message: `Item moved from ${oldPath} to ${newPath}`,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to move file',
      };
    }
  }

  public async removeItem(item: FolderItem): Promise<TreeNode[]> {
    if (this.webContainerInstance) {
      await this.webContainerInstance.fs.rm(String(item.path), {
        recursive: true,
      });
      this.onChange?.();
    }

    const folderStructurePromise = this.fetchFolderStructureInTreeNode('/');

    const removeFromArray = (
      arr: TreeNode[],
      itemToRemove: FolderItem
    ): void => {
      for (let i = arr.length - 1; i >= 0; i--) {
        const node = arr[i];
        if (node.data?.path === itemToRemove.path) {
          arr.splice(i, 1);
          return;
        }
        if (node.children) removeFromArray(node.children, itemToRemove);
      }
    };

    const folderStructure = await folderStructurePromise;
    removeFromArray(folderStructure, item);

    return folderStructure;
  }

  public async downloadProject(name = 'project') {
    const JSZip = (await import('jszip')).default;
    const zip = new JSZip();
    (await this.readAllFiles()).forEach(({ path, content }) => zip.file(path, content));

    const url = URL.createObjectURL(await zip.generateAsync({ type: 'blob' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `${name.replace(/[\\/:*?"<>|]+/g, '-')}.zip`;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      a.remove();
      URL.revokeObjectURL(url);
    }, 0);
  }

  public getAllOpenedFiles() {
    return this.openedFiles;
  }

  public openFile(file: FolderItem) {
    if (this.openedFiles.indexOf(file) < 0) this.openedFiles.push(file);
  }

  public closeFile(file: FolderItem) {
    this.openedFiles.filter((f) => f === file);
  }

  async stopCurrentProject() {
    this.onChange = null;
    this.state.previewUrl = '';
    this.hasProject = false;
    if (this.webContainerInstance) {
      this.webContainerInstance.teardown();
      this.webContainerInstance = null;
    }
  }

  public async loadTemplate(projectType: ProjectType, task?: string): Promise<IProjectFile[]> {
    const templatePath = templatePaths[projectType];
    const load = async (path: string) => {
      const response = await fetchWithTimeout(`${templatePath}/${path}`);
      if (!response.ok) {
        throw new Error(`Failed to fetch ${templatePath}/${path}: ${response.statusText}`);
      }
      return response;
    };

    const fileList = await (await load('template-files.json')).json();
    return Promise.all(
      fileList
        .filter((file) => !file.isDirectory)
        .map(async ({ path }) => ({
          path,
          content:
            task && path === taskPaths[projectType]
              ? new TextEncoder().encode(task)
              : new Uint8Array(await (await load(path)).arrayBuffer()),
        }))
    );
  }

  // Creates a project of a lesson
  async createProject(projectType: ProjectType, task?: string) {
    await this.startProject(await this.loadTemplate(projectType, task));
  }

  // Replaces the current project, installs its packages and starts its server
  public async startProject(files: IProjectFile[]) {
    // The container is booted again only to stop the previous project
    if (this.hasProject) await this.stopCurrentProject();
    await this.ensureInitialized();
    this.hasProject = true;
    // It stays the same if another project is opened meanwhile, so the projects are not mixed
    const container = this.webContainerInstance!;

    for (const { path, content } of files) {
      const folder = path.slice(0, path.lastIndexOf('/') + 1);
      if (folder) await container.fs.mkdir(folder, { recursive: true });
      await container.fs.writeFile(path, content);
    }

    // The output ends with an error when the project is stopped, e.g. to open another one
    const ignoreStopped = () => {};
    const installProcess = await container.spawn('npm', ['install']);
    let installOutput = '';
    installProcess.output.pipeTo(
      new WritableStream({
        write(chunk: string) {
          installOutput += chunk;
        },
      })
    ).catch(ignoreStopped);
    const installExitCode = await installProcess.exit;
    if (installExitCode !== 0) {
      console.error(installOutput);
      throw new Error('The packages of the project were not installed. Check package.json and your connection.');
    }

    const devProcess = await container.spawn('npm', ['run', 'dev']);
    devProcess.exit.catch(ignoreStopped);
    devProcess.output.pipeTo(
      new WritableStream({
        write(chunk: string) {
          console.log(chunk);
        },
      })
    ).catch(ignoreStopped);
  }

  async checkTask(projectType: ProjectType, code: string) {
    try {
      const mainProjectFile = this.getMainProjectFile(projectType);
      await this.setupMessageHandling(mainProjectFile, projectType);

      const iframe = this.getIframe();
      return await this.handleIframeContent(
        iframe,
        mainProjectFile,
        projectType,
        code
      );
    } catch (error) {
      return { success: false, errors: [error.message] };
    }
  }

  private getMainProjectFile(projectType: ProjectType): string {
    if (projectType === ProjectType.VUE) {
      return '/src/App.vue';
    }
    // Vanilla and game projects are HTML-based; the message handler is
    // injected into index.html.
    return '/index.html';
  }

  private async setupMessageHandling(
    mainProjectFile: string,
    projectType: ProjectType
  ) {
    try {
      await this.addEventHandling(mainProjectFile, projectType);
    } catch (error) {
      throw new Error(`Error adding message handling: ${error.message}`);
    }
  }

  private getIframe(): HTMLIFrameElement {
    const iframe = document.getElementById(
      'webContainerIframe'
    ) as HTMLIFrameElement;
    if (!iframe) {
      throw new Error('Iframe was not found');
    }
    return iframe;
  }

  private async handleIframeContent(
    iframe: HTMLIFrameElement,
    mainProjectFile: string,
    projectType: ProjectType,
    code: string
  ): Promise<{ success: boolean; errors?: string[] }> {
    return new Promise((resolve, reject) => {
      const onMessageHandler = async (event: MessageEvent) => {
        if (event.data.type === 'iframeContent') {
          const iframeContent = event.data.content;
          try {
            const document = this.parseDocument(iframeContent);
            eval(code);
          } catch (error) {
            return reject(new Error(error.message));
          }

          try {
            await this.removeMessageHandling(mainProjectFile, projectType);
            resolve({ success: true });
          } catch (error) {
            reject(
              new Error(`Error removing message handling: ${error.message}`)
            );
          } finally {
            window.removeEventListener('message', onMessageHandler);
          }
        }
      };

      window.addEventListener('message', onMessageHandler);

      iframe.onload = () => {
        this.requestIframeContent(iframe);
      };

      if (projectType === ProjectType.VUE) {
        const checkIframeWindow = setInterval(() => {
          if (iframe.contentWindow) {
            clearInterval(checkIframeWindow);
            this.requestIframeContent(iframe);
          }
        }, 100);
      }
    });
  }

  private parseDocument(content: string): Document {
    const parser = new DOMParser();
    return parser.parseFromString(content, 'text/html');
  }

  private requestIframeContent(iframe: HTMLIFrameElement) {
    iframe.contentWindow?.postMessage(
      { type: 'getDocument', content: '' },
      '*'
    );
  }

  private async addEventHandling(filePath: string, projectType: ProjectType) {
    try {
      const messageHandlerCode = getMessageHandlerCode(projectType);
      let updatedContent = '';

      let fileContent = await this.readFile(filePath);
      if (!fileContent) return;

      fileContent = fileContent.replace(messageHandlerCode, '');

      if (projectType === ProjectType.VUE) {
        if (fileContent.includes('</script>')) {
          updatedContent = fileContent.replace(
            '</script>',
            `${messageHandlerCode}</script>`
          );
        } else {
          updatedContent = `${fileContent}
            <script setup>
              ${messageHandlerCode}
            </script>
          `;
        }
      } else {
        // HTML-based projects (vanilla, games): inject before </body>.
        updatedContent = fileContent.replace(
          '</body>',
          `${messageHandlerCode}</body>`
        );
      }
      await this.writeFile(filePath, updatedContent);
    } catch (error) {
      console.error('Error:', error);
    }
  }

  private async removeMessageHandling(
    filePath: string,
    projectType: ProjectType
  ) {
    try {
      const messageHandlerCode = getMessageHandlerCode(projectType);

      const fileContent = await this.readFile(filePath);
      if (!fileContent) return;

      const updatedContent = fileContent.replace(messageHandlerCode, '');
      if (fileContent === updatedContent) return;

      await this.writeFile(filePath, updatedContent);
    } catch (error) {
      console.error('Error:', error);
    }
  }
}
