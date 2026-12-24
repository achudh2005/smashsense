export interface BatteryProfile {
  mode: 'performance' | 'balanced' | 'saver' | 'critical';
  maxFps: number;
  inferenceScale: number;
  enableParticles: boolean;
}

export function selectBatteryProfile(batteryPercent: number, isCharging = false): BatteryProfile {
  if (isCharging || batteryPercent >= 60) {
    return { mode: 'performance', maxFps: 60, inferenceScale: 1.0, enableParticles: true };
  }
  if (batteryPercent >= 30) {
    return { mode: 'balanced', maxFps: 30, inferenceScale: 0.85, enableParticles: true };
  }
  if (batteryPercent >= 15) {
    return { mode: 'saver', maxFps: 24, inferenceScale: 0.7, enableParticles: false };
  }
  return { mode: 'critical', maxFps: 15, inferenceScale: 0.5, enableParticles: false };
}
