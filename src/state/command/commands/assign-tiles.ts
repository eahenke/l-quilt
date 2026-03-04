import type { AppStore } from '@/state/store';
import { UndoableCommand } from '../command';
import {
  selectPattern,
  tilesAssigned,
  type TilesAssignedPayload,
} from '@/state/reducers/doc-reducer';
import type { Coord } from '@/types/pattern';
import { getCellValue } from '@/utils/pattern';

export type AssignTileCommandPayload = {
  tiles: Coord[];
  group: number;
};

export class AssignTilesCommand extends UndoableCommand {
  private store: AppStore;
  private payload: AssignTileCommandPayload;
  private undoPayload?: TilesAssignedPayload;

  constructor(store: AppStore, payload: AssignTileCommandPayload) {
    super();
    this.store = store;
    this.payload = payload;

    this.undoPayload = this.createUndoPayload();
  }

  private createUndoPayload() {
    const pattern = selectPattern(this.store.getState());
    if (!pattern?.pattern) {
      return;
    }

    const groupMap = this.payload.tiles.reduce(
      (accum, coord) => {
        const currentGroup = getCellValue(pattern.pattern, coord) ?? 0;

        if (accum[currentGroup]) {
          accum[currentGroup].push(coord);
        } else {
          accum[currentGroup] = [coord];
        }
        return accum;
      },
      {} as Record<number, Coord[]>
    );

    return { groups: groupMap };
  }

  public execute() {
    this.store.dispatch(
      tilesAssigned({ groups: { [this.payload.group]: this.payload.tiles } })
    );
  }

  public undo() {
    if (!this.undoPayload) {
      return;
    }
    this.store.dispatch(tilesAssigned(this.undoPayload));
  }
}
