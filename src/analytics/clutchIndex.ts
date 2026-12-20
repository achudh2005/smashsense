export interface ClutchPointEvent {
  scoreSelf: number;
  scoreOpp: number;
  won: boolean;
  isGamePointAgainst?: boolean;
  isGamePointFor?: boolean;
}

export interface ClutchIndexReport {
  clutchScore: number; // 0-100
  pressurePointsPlayed: number;
  pressureWinRatePercent: number;
  gamePointsSaved: number;
  gamePointsConverted: number;
  label: 'ice-cold' | 'steady' | 'volatile' | 'tight';
}

export function calculateClutchIndex(events: ClutchPointEvent[]): ClutchIndexReport {
  const pressure = events.filter(
    (e) =>
      (e.scoreSelf >= 18 && e.scoreOpp >= 18) ||
      e.isGamePointAgainst ||
      e.isGamePointFor
  );

  const gpAgainst = events.filter((e) => e.isGamePointAgainst);
  const gpFor = events.filter((e) => e.isGamePointFor);
  const saved = gpAgainst.filter((e) => e.won).length;
  const converted = gpFor.filter((e) => e.won).length;

  const pressureWinRate =
    pressure.length === 0 ? 50 : (pressure.filter((e) => e.won).length / pressure.length) * 100;

  const clutchScore = Math.max(0, Math.min(100, Math.round(pressureWinRate)));
  let label: ClutchIndexReport['label'];
  if (clutchScore >= 70) label = 'ice-cold';
  else if (clutchScore >= 50) label = 'steady';
  else if (clutchScore >= 35) label = 'volatile';
  else label = 'tight';

  return {
    clutchScore,
    pressurePointsPlayed: pressure.length,
    pressureWinRatePercent: Math.round(pressureWinRate * 10) / 10,
    gamePointsSaved: saved,
    gamePointsConverted: converted,
    label,
  };
}
