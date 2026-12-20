export interface LadderEntry {
  playerId: string;
  name: string;
  rank: number;
}

export function canChallenge(ladder: LadderEntry[], challengerId: string, defenderId: string, maxRungsAbove = 3): boolean {
  const c = ladder.find((e) => e.playerId === challengerId);
  const d = ladder.find((e) => e.playerId === defenderId);
  if (!c || !d) return false;
  return c.rank > d.rank && c.rank - d.rank <= maxRungsAbove;
}

export function applyLadderResult(
  ladder: LadderEntry[],
  challengerId: string,
  defenderId: string,
  challengerWon: boolean
): LadderEntry[] {
  const sorted = [...ladder].sort((a, b) => a.rank - b.rank).map((e) => ({ ...e }));
  if (!challengerWon) return sorted;

  const cIdx = sorted.findIndex((e) => e.playerId === challengerId);
  const dIdx = sorted.findIndex((e) => e.playerId === defenderId);
  if (cIdx === -1 || dIdx === -1 || cIdx <= dIdx) return sorted;

  const [challenger] = sorted.splice(cIdx, 1);
  sorted.splice(dIdx, 0, challenger);

  return sorted.map((e, i) => ({ ...e, rank: i + 1 }));
}
