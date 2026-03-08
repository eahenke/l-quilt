import { groupAdded, groupChanged } from '@/state/reducers/doc-reducer';
import { useAppDispatch } from '../state';

export const useGroups = () => {
  const dispatch = useAppDispatch();

  const addGroup = () => {
    dispatch(groupAdded());
  };

  const changeGroup = (id: number) => {
    dispatch(groupChanged(id));
  };

  return {
    addGroup,
    changeGroup,
  };
};
