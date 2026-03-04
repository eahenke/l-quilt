import { cn } from '@/external/ui/lib/utils';
import { withSelectable } from '@/ui/components/selectable/Selectable';
import { serializeCoord } from '@/utils/pattern';

const POINTS_MAP = {
  // Top
  0: '0,0 50,50, 100,0',
  // Right
  1: '100,0 50,50, 100,100',
  // Bottom
  2: '0,100 50,50, 100,100',
  // Left
  3: '0,0 50,50, 0,100',
} as const;

export type TriangleOrientation = 0 | 1 | 2 | 3;

type TriangleProps = {
  orientation: number;
  className?: string;
  layer: number;
  onMouseDown: () => void;
  onMouseEnter: () => void;
  isSelected: boolean;
};

const Triangle = ({
  orientation,
  layer,
  onMouseDown,
  onMouseEnter,
  isSelected,
}: TriangleProps) => {
  if (orientation > 3) {
    return null;
  }
  return (
    <polygon
      className="stroke-neutral-200 pointer-events-all"
      points={POINTS_MAP[orientation as TriangleOrientation]}
      fill={isSelected || layer === 1 ? 'black' : 'transparent'}
      strokeWidth={2}
      onMouseDown={onMouseDown}
      onMouseEnter={onMouseEnter}
    />
  );
};

type FourTriangleCellProps = {
  layers: number[];
  row: number;
  col: number;
};

const SelectableTriangle = withSelectable<TriangleProps>(Triangle);

export const FourTriangleCell = ({
  layers,
  row,
  col,
}: FourTriangleCellProps) => {
  return (
    <svg
      className={cn('absolute')}
      viewBox="0 0 100 100"
      width="100%"
      height="100%"
      preserveAspectRatio="none"
    >
      {layers.map((layer, cellIdx) => {
        const coordStr = serializeCoord([row, col, cellIdx]);
        return (
          <SelectableTriangle
            key={coordStr}
            id={coordStr}
            orientation={cellIdx}
            layer={layer}
          />
        );
      })}
    </svg>
  );
};
