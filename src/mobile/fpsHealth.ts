export interface FpsHealthStatus {
  state: 'smooth' | 'acceptable' | 'degraded' | 'throttle';
  fps: number;
  latencyMs: number;
}

export function evaluateFpsHealth(fps: number, latencyMs: number): FpsHealthStatus {
  if (fps >= 28 && latencyMs <= 45) return { state: 'smooth', fps, latencyMs };
  if (fps >= 20 && latencyMs <= 75) return { state: 'acceptable', fps, latencyMs };
  if (fps >= 12 && latencyMs <= 120) return { state: 'degraded', fps, latencyMs };
  return { state: 'throttle', fps, latencyMs };
}
