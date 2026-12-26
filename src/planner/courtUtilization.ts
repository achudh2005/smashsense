export function calculateCourtUtilization(
  bookedHours: number,
  totalAvailableHours: number
): { occupancyPercent: number; idleHours: number; status: 'low' | 'healthy' | 'peak' } {
  const avail = Math.max(1, totalAvailableHours);
  const booked = Math.min(avail, Math.max(0, bookedHours));
  const occupancyPercent = Math.round((booked / avail) * 1000) / 10;
  const idleHours = Math.round((avail - booked) * 10) / 10;
  const status = occupancyPercent >= 80 ? 'peak' : occupancyPercent >= 50 ? 'healthy' : 'low';
  return { occupancyPercent, idleHours, status };
}
