import {
  groupAdded,
  groupChanged,
  groupUpdated,
  type Group,
} from '@/state/reducers/doc-reducer';
import { useAppDispatch } from '../state';

export const useGroups = () => {
  const dispatch = useAppDispatch();

  const addGroup = () => {
    dispatch(groupAdded());
  };

  const changeActiveGroup = (id: number) => {
    dispatch(groupChanged(id));
  };

  const updateGroup = (id: number, changes: Partial<Group>) => {
    dispatch(groupUpdated({ id, ...changes }));
  };

  return {
    addGroup,
    changeActiveGroup,
    updateGroup,
  };
};
