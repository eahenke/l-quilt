import { cn } from '@/external/ui/lib/utils';
import { selectGroupBackground } from '@/state/reducers/doc-reducer';
import { withSelectable } from '@/ui/components/selectable/Selectable';
import { useAppSelector } from '@/ui/hooks';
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
  group: number;
  onMouseDown: () => void;
  onMouseEnter: () => void;
  isSelected: boolean;
  selectedStyles?: {
    background?: string;
  };
};

const Triangle = ({
  orientation,
  group,
  onMouseDown,
  onMouseEnter,
  isSelected,
  selectedStyles,
}: TriangleProps) => {
  // TODO: Move this to groups hook and wrap
  const groupBackground = useAppSelector(state =>
    selectGroupBackground(state, group)
  );

  if (orientation > 3) {
    return null;
  }

  const defaultFill = groupBackground || 'transparent';
  const selectedFill = selectedStyles?.background ?? defaultFill;
  const fill = isSelected ? selectedFill : defaultFill;

  return (
    <polygon
      className="stroke-neutral-200 pointer-events-all"
      points={POINTS_MAP[orientation as TriangleOrientation]}
      fill={fill}
      strokeWidth={2}
      onMouseDown={onMouseDown}
      onMouseEnter={onMouseEnter}
    />
  );
};

type FourTriangleCellProps = {
  cells: number[];
  row: number;
  col: number;
  selectedStyles?: {
    background?: string;
  };
};

const SelectableTriangle = withSelectable<TriangleProps>(Triangle);

export const FourTriangleCell = ({
  cells,
  row,
  col,
  selectedStyles,
}: FourTriangleCellProps) => {
  return (
    <svg
      className={cn('absolute')}
      viewBox="0 0 100 100"
      width="100%"
      height="100%"
      preserveAspectRatio="none"
    >
      {cells.map((cellVal, cellIdx) => {
        const coordStr = serializeCoord([row, col, cellIdx]);
        return (
          <SelectableTriangle
            key={coordStr}
            id={coordStr}
            orientation={cellIdx}
            group={cellVal}
            selectedStyles={selectedStyles}
          />
        );
      })}
    </svg>
  );
};
