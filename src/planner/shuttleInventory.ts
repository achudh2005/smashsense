export function checkShuttleReorder(
  tubesOnHand: number,
  tubesUsedPerWeek: number,
  leadTimeDays = 5
): { daysRemaining: number; reorderNow: boolean; suggestedOrderTubes: number } {
  const dailyUse = Math.max(0.05, tubesUsedPerWeek / 7);
  const daysRemaining = Math.floor(Math.max(0, tubesOnHand) / dailyUse);
  const reorderNow = daysRemaining <= leadTimeDays + 2;
  const suggestedOrderTubes = reorderNow ? Math.max(4, Math.ceil(tubesUsedPerWeek * 4)) : 0;
  return { daysRemaining, reorderNow, suggestedOrderTubes };
}
