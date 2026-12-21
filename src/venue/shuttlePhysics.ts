export interface TrajectoryPoint {
  t: number;
  x: number;
  y: number;
}

/**
 * Simple numerical shuttlecock drag simulator with aerodynamic deceleration.
 */
export function simulateShuttleFlight(
  initialSpeedKmh: number,
  launchAngleDeg: number,
  startHeightMeters = 2.0,
  dragCoeff = 0.22
): { rangeMeters: number; flightTimeSec: number; points: TrajectoryPoint[] } {
  const v0 = Math.max(1, initialSpeedKmh) / 3.6;
  const rad = (launchAngleDeg * Math.PI) / 180;
  let vx = v0 * Math.cos(rad);
  let vy = v0 * Math.sin(rad);
  let x = 0;
  let y = startHeightMeters;
  let t = 0;
  const dt = 0.02;
  const g = 9.81;

  const points: TrajectoryPoint[] = [{ t: 0, x: 0, y }];

  while (y > 0 && t < 5) {
    const speed = Math.hypot(vx, vy);
    const ax = -dragCoeff * speed * vx;
    const ay = -g - dragCoeff * speed * vy;
    vx += ax * dt;
    vy += ay * dt;
    x += vx * dt;
    y += vy * dt;
    t += dt;
    if (points.length < 150) {
      points.push({
        t: Math.round(t * 100) / 100,
        x: Math.round(x * 100) / 100,
        y: Math.max(0, Math.round(y * 100) / 100),
      });
    }
  }

  return {
    rangeMeters: Math.round(x * 100) / 100,
    flightTimeSec: Math.round(t * 100) / 100,
    points,
  };
}
