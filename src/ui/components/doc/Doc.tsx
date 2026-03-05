import { useAppSelector } from '@/ui/hooks/state';
import { GridTemplate } from './grid-template';
import { Workspace } from './workspace';
import { selectPattern } from '@/state/reducers/doc-reducer';
import { Toolbar } from './tools';
import { cn } from '@/external/ui/lib/utils';

export const Doc = () => {
  const pattern = useAppSelector(selectPattern);

  return (
    <div className="h-full relative">
      <Workspace>
        {pattern ? <GridTemplate grid={pattern.pattern} /> : null}
      </Workspace>
      <div className={cn('absolute bottom-4 left-[50%] z-50')}>
        <Toolbar />
      </div>
    </div>
  );
};
