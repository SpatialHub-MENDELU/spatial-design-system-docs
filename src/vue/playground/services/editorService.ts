import { inject } from "vue";
import { initEditorState } from "../states/EditorState";
import { ILoading } from "../types/loading";
import { IStatePlaygroundEditor } from "../types/states";
import { ProjectService } from "./projectService";

export class EditorService {

  private _state = initEditorState
  private _projectService = inject<ProjectService>('projectService');

  async loadEditor(loading: ILoading) {
    loading.installing = true;
    // Another project can be already loading, do not touch its state
    if (!(await this._projectService?.run())) return;
    loading.installing = false;
    loading.running = false;
  }

  get state(): IStatePlaygroundEditor {
    return this._state
  }

}
