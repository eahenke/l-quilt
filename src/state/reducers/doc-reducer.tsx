import {
  createSlice,
  createEntityAdapter,
  type EntityState,
} from '@reduxjs/toolkit';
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
  id: number;
  type: 'COLOR' | 'IMAGE';
  background: string | null; // TODO: or image blob?
}

interface GroupState extends EntityState<Group, number> {
  currentGroup: number;
  maxId: number;
}

export interface Tool {
  type: ToolType;
}

export interface DocState {
  name: string;
  pattern: Pattern | null;
  groups: GroupState;
  tool: Tool;
}

const groupsAdapter = createEntityAdapter<Group>({
  sortComparer: (a, b) => {
    return a.id - b.id;
  },
});

const initialGroupState: GroupState = groupsAdapter.getInitialState(
  {
    currentGroup: 1,
    maxId: 1,
  },
  [
    {
      name: '',
      id: 1,
      type: 'COLOR',
      background: '#000000',
    },
  ]
);

const initialState: DocState = {
  name: '',
  // TODO: initialize as null and let user select size/create new
  pattern: {
    type: 'CLASSIC',
    pattern: createClassicGrid(10),
  },
  groups: initialGroupState,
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
    groupAdded: state => {
      const newId = state.groups.maxId + 1;

      groupsAdapter.addOne(state.groups, {
        name: '',
        id: newId,
        type: 'COLOR',
        background: '#FFFFFF',
      });
      state.groups.maxId = newId;
    },
    groupChanged: (state, action: PayloadAction<number>) => {
      state.groups.currentGroup = action.payload;
    },
    groupUpdated: (
      state,
      action: PayloadAction<{ id: number } & Partial<Group>>
    ) => {
      const { id, ...changes } = action.payload;
      groupsAdapter.updateOne(state.groups, { id, changes });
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
export const {
  selectById: selectGroup,
  selectAll: selectGroups,
  selectIds: selectGroupIds,
} = groupsAdapter.getSelectors((state: RootState) => state.doc.groups);

export const selectGroupBackground = (state: RootState, groupId: number) => {
  if (groupId === 0) return 'transparent';

  const group = groupsAdapter
    .getSelectors()
    .selectById(state.doc.groups, groupId);
  return group.background ?? '';
};

export const selectCurrentGroup = (state: RootState): Group =>
  groupsAdapter
    .getSelectors()
    .selectById(state.doc.groups, state.doc.groups.currentGroup);

// Actions
export const {
  tilesAssigned,
  toolChanged,
  groupAdded,
  groupChanged,
  groupUpdated,
} = docSlice.actions;
