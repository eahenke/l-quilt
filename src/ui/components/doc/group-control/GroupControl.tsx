import { IconButton } from '@/external/ui/components';
import { selectGroupIds } from '@/state/reducers/doc-reducer';
import { useAppSelector, useGroups } from '@/ui/hooks';
import { PlusCircle } from 'lucide-react';
import { Group } from './group/Group';
import { cn } from '@/external/ui/lib/utils';

type GroupControlProps = {
  className?: string;
};

export const GroupControl = ({ className }: GroupControlProps) => {
  const groupIds = useAppSelector(selectGroupIds);
  const { addGroup } = useGroups();

  return (
    <div
      className={cn('flex flex-col gap-4 overflow-y-auto h-full', className)}
    >
      <p className="text-center">Groups</p>
      <IconButton
        className="self-center"
        tooltip="Add Group"
        icon={<PlusCircle />}
        onClick={addGroup}
      />
      <hr />
      {groupIds.map(id => {
        return <Group key={id} id={id} />;
      })}
    </div>
  );
};
