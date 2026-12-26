export function estimateInterceptWindowMs(
  distanceToNetMeters: number,
  shuttleSpeedKmh: number
): { windowMs: number; interceptable: boolean } {
  const mps = Math.max(1, shuttleSpeedKmh / 3.6);
  const windowMs = Math.round((Math.max(0, distanceToNetMeters) / mps) * 1000);
  return {
    windowMs,
    interceptable: windowMs >= 180,
  };
}
