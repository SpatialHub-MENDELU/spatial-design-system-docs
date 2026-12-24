import { IProjectFile } from '../types/project';
import { ProjectType } from '../types/projectType';

const IGNORED_FOLDERS = ['node_modules', 'dist', '.git', '__MACOSX'];
const IGNORED_FILES = ['package-lock.json', '.DS_Store'];

export const isIgnored = (path: string) => {
  const parts = path.split('/');
  return (
    parts.slice(0, -1).some((part) => IGNORED_FOLDERS.includes(part)) ||
    IGNORED_FOLDERS.includes(parts[parts.length - 1]) ||
    IGNORED_FILES.includes(parts[parts.length - 1])
  );
};

const isUnsafe = (path: string) => path.split('/').includes('..');

export const readFolder = async (files: File[]): Promise<IProjectFile[]> =>
  Promise.all(
    files
      .map((file) => ({ file, path: file.webkitRelativePath || file.name }))
      .filter(({ path }) => !isIgnored(path))
      .map(async ({ file, path }) => ({ path, content: new Uint8Array(await file.arrayBuffer()) }))
  );

export const readZip = async (file: File): Promise<IProjectFile[]> => {
  const JSZip = (await import('jszip')).default;
  const zip = await JSZip.loadAsync(await file.arrayBuffer());
  return Promise.all(
    Object.values(zip.files)
      .filter((entry) => !entry.dir && !isIgnored(entry.name) && !isUnsafe(entry.name))
      .map(async (entry) => ({ path: entry.name, content: await entry.async('uint8array') }))
  );
};

// The project can be inside of a folder, both in a zip and in a selected folder
export const removeRootFolder = (files: IProjectFile[]): IProjectFile[] => {
  const root = files[0]?.path.split('/')[0];
  const isInRoot = files.length > 0 && files.every(({ path }) => path.startsWith(`${root}/`));
  if (!isInRoot || files.some(({ path }) => path === 'package.json')) return files;
  return files.map((file) => ({ ...file, path: file.path.slice(root.length + 1) }));
};

export const getProjectType = (files: IProjectFile[]): ProjectType => {
  const file = files.find(({ path }) => path === 'package.json');
  if (!file) {
    throw new Error('Choose the main folder of a project, with the file package.json in it.');
  }

  let data;
  try {
    data = JSON.parse(new TextDecoder().decode(file.content));
  } catch {
    throw new Error('The file package.json is not valid.');
  }
  if (!data.scripts?.dev) {
    throw new Error('The project cannot be started, there is no script "dev" in package.json.');
  }

  const dependencies = { ...data.dependencies, ...data.devDependencies };
  if (dependencies.vue) return ProjectType.VUE;
  if (dependencies['@c-frame/aframe-physics-system']) return ProjectType.GAMES;
  return ProjectType.VANILLA;
};
