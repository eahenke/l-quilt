import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../store';
import { createClassicGrid } from '@/utils/array';
import type { Coord } from '@/types/pattern';

// TODO: Clean up types, move to types folder
type ToolType = 'ASSIGN' | 'ERASE';

interface Pattern {
  type: 'CLASSIC';
  pattern: number[][][];
}

interface Group {
  name: string;
  order: number;
  type: 'COLOR' | 'IMAGE';
  background: string | null; // TODO: or image blob?
}

interface Tool {
  type: ToolType;
}

export interface DocState {
  name: string;
  pattern: Pattern | null;
  groups: Group[];
  currentLayer: number;
  tool: Tool;
}

const initialState: DocState = {
  name: '',
  // TODO: initialize as null and let user select size/create new
  pattern: {
    type: 'CLASSIC',
    pattern: createClassicGrid(10),
  },
  groups: [
    {
      name: '',
      order: 1,
      type: 'COLOR',
      background: null,
    },
  ],
  currentLayer: 1,
  tool: {
    type: 'ASSIGN',
  },
};

interface TilesAssignedPayload {
  group: number;
  tiles: Coord[]; // TODO: Handle other pattern types
}

export const docSlice = createSlice({
  name: 'doc',
  initialState,
  reducers: {
    tilesAssigned: (state, action: PayloadAction<TilesAssignedPayload>) => {
      if (!state.pattern?.pattern) return;

      action.payload.tiles.forEach(coords => {
        const [row, col, cell] = coords;
        state.pattern!.pattern[row][col][cell] = action.payload.group;
      });
    },
  },
});

// Selectors
// TODO: memoize?
export const selectPattern = (state: RootState) => state.doc.pattern;
export const selectTool = (state: RootState) => state.doc.tool;

export const { tilesAssigned } = docSlice.actions;
