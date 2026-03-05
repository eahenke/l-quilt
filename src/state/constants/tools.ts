import type { ToolType } from '../reducers/doc-reducer';

export const TOOLS: Record<ToolType, ToolType> = {
  ASSIGN: 'ASSIGN',
  ERASE: 'ERASE',
} as const;
