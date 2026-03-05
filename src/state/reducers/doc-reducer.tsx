import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../store';
import { createClassicGrid } from '@/utils/array';
import type { Coord } from '@/types/pattern';

// TODO: Clean up types, move to types folder
export type ToolType = 'ASSIGN' | 'ERASE';

interface Pattern {
  type: 'CLASSIC';
  pattern: number[][][];
}

export interface Group {
  name: string;
  order: number;
  type: 'COLOR' | 'IMAGE';
  background: string | null; // TODO: or image blob?
}

export interface Tool {
  type: ToolType;
}

export interface DocState {
  name: string;
  pattern: Pattern | null;
  groups: Group[];
  currentGroup: number;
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
      order: 0,
      type: 'COLOR',
      background: 'transparent',
    },
    {
      name: '',
      order: 1,
      type: 'COLOR',
      background: '#000000',
    },
  ],
  currentGroup: 1,
  tool: {
    type: 'ASSIGN',
  },
};

export type TilesAssignedPayload = {
  groups: Record<number, Coord[]>;
};

export const docSlice = createSlice({
  name: 'doc',
  initialState,
  reducers: {
    tilesAssigned: (state, action: PayloadAction<TilesAssignedPayload>) => {
      const { pattern } = state;

      if (!pattern?.pattern) {
        return;
      }

      Object.entries(action.payload.groups).forEach(([group, coords]) => {
        const groupNum = parseInt(group, 10);
        coords.forEach(coord => {
          const [row, col, cell] = coord;
          pattern.pattern[row][col][cell] = groupNum;
        });
      });
    },
    toolChanged: (state, action: PayloadAction<ToolType>) => {
      state.tool = {
        type: action.payload,
      };
    },
  },
});

// Selectors
// TODO: memoize?

// Pattern
export const selectPattern = (state: RootState) => state.doc.pattern;

// Tool
export const selectTool = (state: RootState) => state.doc.tool;

// Group
export const selectGroupBackground = (state: RootState, group: number) =>
  state.doc.groups[group]?.background ?? '';
export const selectCurrentGroup = (state: RootState) =>
  state.doc.groups[state.doc.currentGroup];

// Actions
export const { tilesAssigned, toolChanged } = docSlice.actions;
