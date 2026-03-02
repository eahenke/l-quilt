import './grid-template.css';
import { GridTriangle, type TriangleOrientation } from './GridTriangle';

type GridTemplateProps = {
  grid: number[][][];
};

// TODO: move to types file or monkey patch React.CSSProperties
type CssVariableStyles = {
  [key: `--${string}`]: string | number;
};

export const GridTemplate = ({ grid }: GridTemplateProps) => {
  const cols = grid[0].length;

  // TODO: reconsider size here
  const gridContainerStyles: React.CSSProperties & CssVariableStyles = {
    maxWidth: '600px',
    maxHeight: '600px',
    '--grid-template-cols': cols,
  };

  return (
    <div
      className="bg-white shadow-xl grid-template w-full h-full"
      style={gridContainerStyles}
    >
      {grid.map((row, rowIdx) => {
        return row.map((col, colIdx) => {
          return (
            <div
              key={`${rowIdx}-${colIdx}`}
              className="border-neutral-200 relative"
            >
              {col.map((_cell, cellIdx) => {
                return (
                  <GridTriangle
                    key={`${rowIdx}-${colIdx}-${cellIdx}`}
                    orientation={cellIdx as TriangleOrientation}
                  />
                );
              })}
            </div>
          );
        });
      })}
    </div>
  );
};
