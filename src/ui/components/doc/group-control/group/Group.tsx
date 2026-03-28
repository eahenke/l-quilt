import { EditableText } from '@/external/ui/components';
import { Button } from '@/external/ui/components/core/button';
import { InputColor } from '@/external/ui/components/input-color';
import { cn } from '@/external/ui/lib/utils';
import { selectCurrentGroup, selectGroup } from '@/state/reducers/doc-reducer';
import { useAppSelector, useGroups } from '@/ui/hooks';

type GroupProps = {
  id: number;
};

export const Group = ({ id }: GroupProps) => {
  const group = useAppSelector(state => selectGroup(state, id));
  const currentGroup = useAppSelector(selectCurrentGroup);
  const { changeActiveGroup, updateGroup } = useGroups();

  const isSelected = id === currentGroup.id;
  const groupLabel = group.name || `Group ${id}`;

  const handleColorChange = (color: string) => {
    updateGroup(id, { background: color });
  };

  const handleNameChange = (name: string) => {
    updateGroup(id, { name });
  };

  return (
    // TODO: This is not keyboard focusable for some reason
    <Button
      className="w-full h-auto"
      variant="ghost"
      asChild
      onClick={() => changeActiveGroup(id)}
    >
      <div
        className={cn(
          { 'border-2 border-ring rounded': isSelected },
          'flex justify-start items-center gap-4 p-4'
        )}
      >
        <InputColor
          className="h-10 w-10 border"
          color={group.background || ''}
          onChange={handleColorChange}
        />
        {/* TODO: Create Typography scale/components */}
        <EditableText label="Rename group" onSave={handleNameChange}>
          {groupLabel}
        </EditableText>
      </div>
    </Button>
  );
};
