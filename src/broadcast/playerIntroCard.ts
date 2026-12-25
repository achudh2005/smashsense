export interface PlayerIntroStats {
  name: string;
  winRatePercent: number;
  topSmashKmh: number;
  elo: number;
}

export function buildHeadToHeadIntroCard(a: PlayerIntroStats, b: PlayerIntroStats): {
  favorite: string;
  eloGap: number;
  smashEdge: string;
} {
  const eloGap = Math.abs(a.elo - b.elo);
  const favorite = a.elo === b.elo ? 'Even' : a.elo > b.elo ? a.name : b.name;
  const smashEdge =
    a.topSmashKmh === b.topSmashKmh
      ? 'Even'
      : a.topSmashKmh > b.topSmashKmh
        ? `${a.name} (+${Math.round(a.topSmashKmh - b.topSmashKmh)} km/h)`
        : `${b.name} (+${Math.round(b.topSmashKmh - a.topSmashKmh)} km/h)`;

  return { favorite, eloGap, smashEdge };
}
