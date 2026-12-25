export function formatScoreTicker(input: {
  nameA: string;
  nameB: string;
  scoreA: number;
  scoreB: number;
  server: 'A' | 'B';
  games?: Array<[number, number]>;
}): string {
  const prev = input.games && input.games.length > 0 ? `${input.games.map(([a, b]) => `${a}-${b}`).join(' ')} | ` : '';
  const markA = input.server === 'A' ? '● ' : '';
  const markB = input.server === 'B' ? ' ●' : '';
  return `${prev}${markA}${input.nameA} ${input.scoreA}–${input.scoreB} ${input.nameB}${markB}`;
}
