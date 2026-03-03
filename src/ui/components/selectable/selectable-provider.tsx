import { useEffect, useState, type ReactNode } from 'react';
import type {
  SelectableContextType,
  SelectableState,
} from './selectable-context';
import { SelectableContext } from './selectable-context';

type SelectableProviderProps = {
  children: ReactNode;
  onComplete: (selected: Set<string>) => void;
};

export const SelectableProvider = ({
  children,
  onComplete,
}: SelectableProviderProps) => {
  const [state, setState] = useState<SelectableState>('idle');
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const updateSelected = (id: string) => {
    setSelected(prev => {
      const next = new Set(prev);
      next.add(id);

      return next;
    });
  };

  const handleMouseDown = (id: string) => {
    setState('active');
    updateSelected(id);
  };

  const handleMouseEnter = (id: string) => {
    if (state !== 'active') {
      return;
    }
    updateSelected(id);
  };

  useEffect(() => {
    const handleMouseUp = () => {
      if (state !== 'active' || selected.size === 0) {
        return;
      }

      onComplete(selected);
      setState('idle');
      setSelected(new Set([]));
    };
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
    };
    // TODO: Check if this renders too frequently
  }, [onComplete, selected, state]);

  const value: SelectableContextType = {
    state,
    selected,
    handleMouseDown,
    handleMouseEnter,
  };

  return (
    <SelectableContext.Provider value={value}>
      {children}
    </SelectableContext.Provider>
  );
};
