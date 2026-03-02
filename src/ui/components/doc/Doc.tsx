import { useAppSelector } from '@/ui/hooks/state';
import { GridTemplate } from './grid-template';
import { Workspace } from './workspace';
import { selectPattern } from '@/state/reducers/doc-reducer';

export const Doc = () => {
  const pattern = useAppSelector(selectPattern);

  return (
    <div className="h-full">
      <Workspace>
        {pattern ? <GridTemplate grid={pattern.pattern} /> : null}
      </Workspace>
    </div>
  );
};
