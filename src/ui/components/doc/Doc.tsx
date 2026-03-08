import { useAppSelector } from '@/ui/hooks/state';
import { GridTemplate } from './grid-template';
import { Workspace } from './workspace';
import { selectPattern } from '@/state/reducers/doc-reducer';
import { DocSidebar } from './doc-sidebar/DocSidebar';

export const Doc = () => {
  const pattern = useAppSelector(selectPattern);

  return (
    <>
      <DocSidebar />
      <div className="h-full w-full">
        <Workspace>
          {pattern ? <GridTemplate grid={pattern.pattern} /> : null}
        </Workspace>
      </div>
    </>
  );
};
