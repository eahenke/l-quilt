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

type GridTriangleProps = {
  orientation: TriangleOrientation;
};

export const GridTriangle = ({ orientation }: GridTriangleProps) => {
  return (
    <svg
      className="absolute"
      viewBox="0 0 100 100"
      width="100%"
      height="100%"
      preserveAspectRatio="none"
    >
      <polygon
        className="stroke-neutral-200"
        points={POINTS_MAP[orientation]}
        fill="none"
        strokeWidth={2}
      />
    </svg>
  );
};
