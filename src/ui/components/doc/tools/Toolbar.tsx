import { cn } from '@/external/ui/lib/utils';
import { Eraser, MousePointer } from 'lucide-react';
import type { ToolType } from '@/state/reducers/doc-reducer';
import { IconButton } from '@/external/ui/components';
import { useTools } from '@/ui/hooks/use-tools/use-tools';
import { TOOLS } from '@/state/constants';

type ToolConfig = {
  type: ToolType;
  Icon: React.ComponentType;
  text: string;
};

const TOOLBAR_ITEMS: ToolConfig[] = [
  {
    type: TOOLS.ASSIGN,
    text: 'Assign to group',
    Icon: MousePointer,
  },
  {
    type: TOOLS.ERASE,
    text: 'Erase',
    Icon: Eraser,
  },
];

export const Toolbar = () => {
  const { currentTool, changeTool } = useTools();

  const handleClick = (type: ToolType) => {
    if (type !== currentTool.type) {
      changeTool(type);
    }
  };

  /**
   TODO:
    - style cursor differently based on tool
    - Fix positioning relative to grid
    - Improve styling of active element
   */
  return (
    <div className={cn('rounded-4xl bg-white shadow-2xl py-2 px-4 flex gap-4')}>
      {TOOLBAR_ITEMS.map(({ type, text, Icon }) => {
        return (
          <IconButton
            className={cn({
              'border-ring border': currentTool.type === type,
            })}
            key={type}
            onClick={() => handleClick(type)}
            tooltip={text}
            icon={<Icon />}
          />
        );
      })}
    </div>
  );
};
