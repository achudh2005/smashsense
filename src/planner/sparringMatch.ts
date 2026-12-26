export function scoreSparringCompatibility(
  ratingGap: number,
  sharedSlotsCount: number,
  differentStyles: boolean
): { score: number; recommended: boolean } {
  const gapScore = Math.max(0, 60 - Math.abs(ratingGap) * 0.15);
  const slotScore = Math.min(25, Math.max(0, sharedSlotsCount) * 8);
  const styleBonus = differentStyles ? 15 : 5;
  const score = Math.round(Math.min(100, gapScore + slotScore + styleBonus));
  return { score, recommended: score >= 70 };
}
