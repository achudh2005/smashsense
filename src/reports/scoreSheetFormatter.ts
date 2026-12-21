export interface ScoreSheetRow {
  rallyNumber: number;
  winner: 'A' | 'B';
  scoreA: number;
  scoreB: number;
  server: 'A' | 'B';
}

export function buildRunningScoreSheet(
  rallyWinners: Array<'A' | 'B'>,
  initialServer: 'A' | 'B' = 'A'
): ScoreSheetRow[] {
  let scoreA = 0;
  let scoreB = 0;
  let server = initialServer;

  return rallyWinners.map((winner, idx) => {
    if (winner === 'A') scoreA += 1;
    else scoreB += 1;

    const currentServer = server;
    server = winner; // BWF rally-point: winner serves next

    return {
      rallyNumber: idx + 1,
      winner,
      scoreA,
      scoreB,
      server: currentServer,
    };
  });
}
