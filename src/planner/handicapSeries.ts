export function generateHandicapSeries(
  baseHandicap: number,
  results: Array<'favored-won' | 'underdog-won'>
): number[] {
  let current = Math.max(0, Math.min(12, Math.round(baseHandicap)));
  const series = [current];
  for (const r of results) {
    current = r === 'favored-won' ? Math.min(12, current + 1) : Math.max(0, current - 1);
    series.push(current);
  }
  return series;
}
