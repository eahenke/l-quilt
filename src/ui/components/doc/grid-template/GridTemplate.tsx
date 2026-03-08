import './grid-template.css';
import { useAppSelector } from '@/ui/hooks/state';
import {
  selectCurrentGroup,
  selectTool,
  type Group,
  type Tool,
} from '@/state/reducers/doc-reducer';
import { FourTriangleCell } from './FourTriangleCell';
import { SelectableProvider } from '@/ui/components/selectable/selectable-provider';
import { toCoord, type ClassicPatternGrid } from '@/utils/pattern';
import { useAssignTool } from '@/ui/hooks/use-assign-tool/use-assign-tool';
import { TOOLS } from '@/state/constants';

type GridTemplateProps = {
  grid: ClassicPatternGrid;
};

// TODO: move to types file or monkey patch React.CSSProperties
type CssVariableStyles = {
  [key: `--${string}`]: string | number;
};

// TODO: clean up nullish typing of selected styles
const getPreviewStyles = (currentTool: Tool, currentGroup: Group) => {
  if (currentTool.type === TOOLS.ASSIGN) {
    return {
      background: currentGroup.background ?? undefined,
    };
  }

  if (currentTool.type === TOOLS.ERASE) {
    return {
      background: 'transparent',
    };
  }

  return;
};

export const GridTemplate = ({ grid }: GridTemplateProps) => {
  const currentTool = useAppSelector(selectTool);
  const currentGroup = useAppSelector(selectCurrentGroup);
  const { tilesAssigned } = useAssignTool();

  const onTileAssign = (selected: Set<string>) => {
    const tiles = Array.from(selected, toCoord);

    if (currentTool.type === TOOLS.ERASE) {
      tilesAssigned({ tiles, group: 0 });
    }
    if (currentTool.type === TOOLS.ASSIGN) {
      tilesAssigned({ tiles, group: currentGroup.id });
    }
  };

  const previewStyles = getPreviewStyles(currentTool, currentGroup);

  const cols = grid[0].length;

  // TODO: reconsider size here
  const gridContainerStyles: React.CSSProperties & CssVariableStyles = {
    maxWidth: '600px',
    maxHeight: '600px',
    '--grid-template-cols': cols,
  };

  return (
    <>
      <div
        className="bg-white shadow-xl grid-template w-full h-full"
        style={gridContainerStyles}
      >
        <SelectableProvider onComplete={onTileAssign}>
          {grid.map((row, rowIdx) => {
            return row.map((col, colIdx) => {
              return (
                <div
                  key={`${rowIdx}-${colIdx}`}
                  className="border-neutral-200 relative"
                >
                  <FourTriangleCell
                    selectedStyles={previewStyles}
                    cells={col}
                    key={`${rowIdx}-${colIdx}`}
                    row={rowIdx}
                    col={colIdx}
                  ></FourTriangleCell>
                </div>
              );
            });
          })}
        </SelectableProvider>
      </div>
    </>
  );
};
