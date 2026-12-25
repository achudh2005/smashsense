export interface SideOutcome {
  side: 'near' | 'far';
  won: boolean;
}

export function analyzeCourtSideSplit(points: SideOutcome[]): {
  nearWinRatePercent: number;
  farWinRatePercent: number;
  preferredSide: 'near' | 'far' | 'even';
} {
  const near = points.filter((p) => p.side === 'near');
  const far = points.filter((p) => p.side === 'far');
  const pct = (arr: SideOutcome[]) =>
    arr.length === 0 ? 0 : Math.round((arr.filter((p) => p.won).length / arr.length) * 1000) / 10;

  const nRate = pct(near);
  const fRate = pct(far);
  const preferredSide = Math.abs(nRate - fRate) < 5 ? 'even' : nRate > fRate ? 'near' : 'far';

  return { nearWinRatePercent: nRate, farWinRatePercent: fRate, preferredSide };
}
