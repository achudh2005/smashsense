export function calculateTaperVolume(
  normalWeeklyMinutes: number,
  daysUntilTournament: number
): { targetMinutes: number; reductionPercent: number; keepIntensityHigh: boolean } {
  const normal = Math.max(0, normalWeeklyMinutes);
  const reductionPercent = daysUntilTournament <= 4 ? 60 : daysUntilTournament <= 7 ? 45 : 25;
  const targetMinutes = Math.round(normal * (1 - reductionPercent / 100));
  return { targetMinutes, reductionPercent, keepIntensityHigh: true };
}
