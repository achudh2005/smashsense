export function scoreLaneCoverage(leftX: number, rightX: number, courtWidth = 6.1): {
  middleGapMeters: number;
  leftGapMeters: number;
  rightGapMeters: number;
  weakestLane: 'left' | 'middle' | 'right';
} {
  const lx = Math.min(leftX, rightX);
  const rx = Math.max(leftX, rightX);
  const round2 = (n: number) => Math.round(Math.max(0, n) * 100) / 100;
  const leftGapMeters = round2(lx);
  const middleGapMeters = round2(rx - lx);
  const rightGapMeters = round2(courtWidth - rx);

  const weakestLane =
    middleGapMeters >= leftGapMeters && middleGapMeters >= rightGapMeters
      ? 'middle'
      : leftGapMeters >= rightGapMeters
        ? 'left'
        : 'right';

  return { middleGapMeters, leftGapMeters, rightGapMeters, weakestLane };
}
