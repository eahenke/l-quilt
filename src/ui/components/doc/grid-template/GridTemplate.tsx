import './grid-template.css';
import { useAppSelector } from '@/ui/hooks/state';
import { selectTool } from '@/state/reducers/doc-reducer';
import { FourTriangleCell } from './FourTriangleCell';
import { SelectableProvider } from '@/ui/components/selectable/selectable-provider';
import { toCoord, type ClassicPatternGrid } from '@/utils/pattern';
import { useAssignTool } from '@/ui/hooks/use-assign-tool/use-assign-tool';

type GridTemplateProps = {
  grid: ClassicPatternGrid;
};

// TODO: move to types file or monkey patch React.CSSProperties
type CssVariableStyles = {
  [key: `--${string}`]: string | number;
};

export const GridTemplate = ({ grid }: GridTemplateProps) => {
  const currentTool = useAppSelector(selectTool);
  const { tilesAssigned } = useAssignTool();

  const onTileAssign = (selected: Set<string>) => {
    if (currentTool.type !== 'ASSIGN') {
      return;
    }
    const tiles = Array.from(selected, toCoord);

    tilesAssigned({ tiles, group: 1 });
  };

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
                    layers={col}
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
