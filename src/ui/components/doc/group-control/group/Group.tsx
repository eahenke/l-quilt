import { Button } from '@/external/ui/components/core/button';
import { cn } from '@/external/ui/lib/utils';
import { selectCurrentGroup, selectGroup } from '@/state/reducers/doc-reducer';
import { useAppSelector, useGroups } from '@/ui/hooks';

type GroupProps = {
  id: number;
};

export const Group = ({ id }: GroupProps) => {
  const group = useAppSelector(state => selectGroup(state, id));
  const currentGroup = useAppSelector(selectCurrentGroup);
  const { changeGroup } = useGroups();

  const isSelected = id === currentGroup.id;
  const groupLabel = group.name || `Group ${id}`;

  return (
    <Button
      className="w-full h-auto"
      variant="ghost"
      asChild
      onClick={() => changeGroup(id)}
    >
      <div
        className={cn(
          { 'border-2 border-ring rounded': isSelected },
          'flex justify-start items-center gap-4 p-4'
        )}
      >
        <div
          className={cn('border h-10 w-10')}
          style={{ backgroundColor: group.background || '' }}
        />
        {/* TODO: Create Typography scale/components */}
        <span>{groupLabel}</span>
      </div>
    </Button>
  );
};
