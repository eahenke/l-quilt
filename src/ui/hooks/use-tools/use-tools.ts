import { useAppDispatch, useAppSelector } from '../state';
import {
  selectTool,
  toolChanged,
  type ToolType,
} from '@/state/reducers/doc-reducer';

export const useTools = () => {
  const currentTool = useAppSelector(selectTool);
  const dispatch = useAppDispatch();

  const changeTool = (toolType: ToolType) => {
    dispatch(toolChanged(toolType));
  };

  return {
    changeTool,
    currentTool,
  };
};
