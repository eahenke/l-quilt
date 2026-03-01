import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../store';
import { createClassicGrid } from '@/utils/array';

// TODO: Clean up types, move to types folder
type ToolType = 'ASSIGN' | 'ERASE';

interface Pattern {
  type: 'CLASSIC';
  pattern: number[][][];
}

interface Layer {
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
  layers: Layer[];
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
  layers: [
    {
      name: '',
      order: 0,
      type: 'COLOR',
      background: null,
    },
  ],
  currentLayer: 0,
  tool: {
    type: 'ASSIGN',
  },
};

interface TilesAssignedPayload {
  layer: number;
  tiles: [number, number, number][]; // TODO: Handle other pattern types
}

export const docSlice = createSlice({
  name: 'doc',
  initialState,
  reducers: {
    tilesAssigned: (state, action: PayloadAction<TilesAssignedPayload>) => {
      action.payload.tiles.forEach(coords => {
        if (!state.pattern?.pattern) return;
        const [row, col, cell] = coords;

        state.pattern.pattern[row][col][cell] = action.payload.layer;
      });
    },
  },
});

// Selectors
// TODO: memoize?
export const selectPattern = (state: RootState) => state.doc.pattern;

export const { tilesAssigned } = docSlice.actions;
