export function formatTextRecap(input: {
  winner: string;
  loser: string;
  scoreline: string;
  mvp?: string;
  topSmashKmh?: number;
}): string {
  const parts = [`Match Final: ${input.winner} def. ${input.loser} (${input.scoreline})`];
  if (input.mvp) parts.push(`MVP: ${input.mvp}`);
  if (input.topSmashKmh) parts.push(`Top Smash: ${Math.round(input.topSmashKmh)} km/h`);
  parts.push('Tracked on SmashSense');
  return parts.join(' | ');
}
