import { ProjectType } from './projectType';

export interface IProjectFile {
  // Without the leading slash, e.g. src/main.js
  path: string;
  // Files can be binary (models, images)
  content: Uint8Array;
}

export interface IProject {
  id: string;
  name: string;
  type: ProjectType;
  updatedAt: number;
}

export enum SaveStatus {
  SAVED = 'saved',
  SAVING = 'saving',
  ERROR = 'error',
}
