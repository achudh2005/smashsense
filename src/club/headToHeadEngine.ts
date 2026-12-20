export interface HeadToHeadMatch {
  dateIso: string;
  playerA: string;
  playerB: string;
  pointsA: number;
  pointsB: number;
  gamesA: number;
  gamesB: number;
}

export interface HeadToHeadSummary {
  matchesPlayed: number;
  winsA: number;
  winsB: number;
  gameDiffA: number;
  pointDiffA: number;
  currentStreak: string;
  avgPointMargin: number;
}

export function summarizeHeadToHead(
  matches: HeadToHeadMatch[],
  nameA: string,
  nameB: string
): HeadToHeadSummary {
  const relevant = matches
    .filter(
      (m) =>
        (m.playerA === nameA && m.playerB === nameB) ||
        (m.playerA === nameB && m.playerB === nameA)
    )
    .sort((a, b) => Date.parse(a.dateIso) - Date.parse(b.dateIso));

  let winsA = 0;
  let winsB = 0;
  let gameDiffA = 0;
  let pointDiffA = 0;
  let marginSum = 0;
  let streakWinner = '';
  let streakCount = 0;

  for (const m of relevant) {
    const aIsFirst = m.playerA === nameA;
    const pA = aIsFirst ? m.pointsA : m.pointsB;
    const pB = aIsFirst ? m.pointsB : m.pointsA;
    const gA = aIsFirst ? m.gamesA : m.gamesB;
    const gB = aIsFirst ? m.gamesB : m.gamesA;

    gameDiffA += gA - gB;
    pointDiffA += pA - pB;
    marginSum += Math.abs(pA - pB);

    const winner = gA > gB || (gA === gB && pA > pB) ? nameA : nameB;
    if (winner === nameA) winsA += 1;
    else winsB += 1;

    if (winner === streakWinner) {
      streakCount += 1;
    } else {
      streakWinner = winner;
      streakCount = 1;
    }
  }

  return {
    matchesPlayed: relevant.length,
    winsA,
    winsB,
    gameDiffA,
    pointDiffA,
    currentStreak: streakCount > 0 ? `${streakWinner} W${streakCount}` : 'None',
    avgPointMargin: relevant.length === 0 ? 0 : Math.round((marginSum / relevant.length) * 10) / 10,
  };
}
