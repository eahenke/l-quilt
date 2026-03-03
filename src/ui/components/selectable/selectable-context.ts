import { createContext } from '@/utils/context';

export type SelectableState = 'active' | 'idle';

export type SelectableContextType = {
  state: SelectableState;
  selected: Set<string>;
  handleMouseDown: (id: string) => void;
  handleMouseEnter: (id: string) => void;
};

const [Selectable, useSelectable] = createContext<SelectableContextType>({
  name: 'SelectableContext',
});

export const SelectableContext = Selectable;
export const useSelectableContext = () => useSelectable();
