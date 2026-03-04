import { useAppStore } from '../state';
import { commandManager, AssignTilesCommand } from '@/state/command';
import type { Coord } from '@/types/pattern';

type TilesAssignedPayload = {
  tiles: Coord[];
  group: number;
};

// TODO: Reconsider how best to pass actions through command manager - middleware, or directly.
export const useAssignTool = () => {
  const store = useAppStore();

  const tilesAssigned = (payload: TilesAssignedPayload) => {
    const command = new AssignTilesCommand(store, payload);
    commandManager.executeCommand(command);
  };

  return {
    tilesAssigned,
  };
};
