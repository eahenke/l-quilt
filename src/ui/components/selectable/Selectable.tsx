import React from 'react';
import { useSelectableContext } from './selectable-context';

interface InjectedProps {
  isSelected: boolean;
  onMouseDown: () => void;
  onMouseEnter: () => void;
}

interface ExternalProps {
  id: string;
}

export function withSelectable<P>(
  WrappedComponent: React.ComponentType<P & InjectedProps>
) {
  const displayName =
    WrappedComponent.displayName || WrappedComponent.name || 'Component';

  type Props = Omit<P, keyof InjectedProps> & ExternalProps;

  const SelectableComponent = (props: Props) => {
    const { id, ...remaining } = props;
    const { selected, handleMouseDown, handleMouseEnter } =
      useSelectableContext();
    const isSelected = selected.has(id);

    return (
      <WrappedComponent
        {...(remaining as P)}
        isSelected={isSelected}
        onMouseDown={() => handleMouseDown(id)}
        onMouseEnter={() => handleMouseEnter(id)}
      />
    );
  };

  SelectableComponent.displayName = `withSelectable(${displayName})`;

  return SelectableComponent;
}
