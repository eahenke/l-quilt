export const createArray = <T>(n: number, fillValue: T): T[] => {
  return Array(n).fill(fillValue);
};

export const createClassicGrid = (rows: number, cols = rows): number[][][] => {
  return createArray(rows, createArray(cols, createArray(4, 0)));
};
