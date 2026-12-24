import { IProject, IProjectFile } from '../types/project';

const DATABASE = 'sds-playground';
const PROJECTS = 'projects';
const FILES = 'files';

// Projects saved in this browser. IndexedDB is used, because localStorage is too small for models
// and images. The files are separate, so that the list of projects does not load them.
export class ProjectStorageService {
  private database: Promise<IDBDatabase> | null = null;

  private open(): Promise<IDBDatabase> {
    if (!this.database) {
      this.database = new Promise<IDBDatabase>((resolve, reject) => {
        const request = indexedDB.open(DATABASE, 1);
        request.onupgradeneeded = () => {
          request.result.createObjectStore(PROJECTS, { keyPath: 'id' });
          request.result.createObjectStore(FILES);
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
      this.database.catch(() => (this.database = null));
    }
    return this.database;
  }

  // Runs requests in one transaction and waits until it is really written
  private async run<T>(
    mode: IDBTransactionMode,
    action: (projects: IDBObjectStore, files: IDBObjectStore) => IDBRequest<T> | void
  ): Promise<T | undefined> {
    const database = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = database.transaction([PROJECTS, FILES], mode);
      const request = action(transaction.objectStore(PROJECTS), transaction.objectStore(FILES));
      transaction.oncomplete = () => resolve(request ? request.result : undefined);
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error);
    });
  }

  public async list(): Promise<IProject[]> {
    const projects = (await this.run<IProject[]>('readonly', (store) => store.getAll())) ?? [];
    return projects.sort((a, b) => b.updatedAt - a.updatedAt);
  }

  public async getFiles(id: string): Promise<IProjectFile[]> {
    const files = await this.run<IProjectFile[]>('readonly', (_, store) => store.get(id));
    if (!files) throw new Error('The project was not found in this browser.');
    return files;
  }

  public async save(project: IProject, files?: IProjectFile[]): Promise<void> {
    await this.run('readwrite', (projectStore, fileStore) => {
      // A copy, because reactive objects cannot be stored
      projectStore.put({ ...project });
      if (files) fileStore.put(files, project.id);
    });
  }

  public async remove(id: string): Promise<void> {
    await this.run('readwrite', (projectStore, fileStore) => {
      projectStore.delete(id);
      fileStore.delete(id);
    });
  }
}
