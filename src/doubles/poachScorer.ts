export function scorePoachOpportunity(
  opponentReplyHeightMeters: number,
  netPlayerDistanceMeters: number
): { score: number; goForKill: boolean } {
  const heightBonus = Math.min(60, Math.max(0, (opponentReplyHeightMeters - 1.4) * 80));
  const proximityBonus = Math.min(40, Math.max(0, (2.2 - netPlayerDistanceMeters) * 25));
  const score = Math.round(heightBonus + proximityBonus);
  return { score, goForKill: score >= 65 };
}
