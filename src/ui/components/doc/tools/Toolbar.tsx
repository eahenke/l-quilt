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
    - Improve styling of active element
   */
  return (
    <div className="px-16 flex flex-col gap-4">
      <p className="text-center">Tools</p>
      <div className={cn('grid grid-cols-2')}>
        {TOOLBAR_ITEMS.map(({ type, text, Icon }) => {
          return (
            <IconButton
              className={cn(
                {
                  'border-ring border': currentTool.type === type,
                },
                'w-10 h-10'
              )}
              key={type}
              onClick={() => handleClick(type)}
              tooltip={text}
              icon={<Icon />}
            />
          );
        })}
      </div>
    </div>
  );
};
