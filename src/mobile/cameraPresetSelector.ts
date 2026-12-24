export type CameraPresetId = '480p' | '720p60' | '1080p60';

export function recommendCameraPreset(
  tier: 'budget' | 'midrange' | 'flagship',
  lux: number,
  batteryPercent: number
): CameraPresetId {
  if (batteryPercent < 20 || tier === 'budget') return '480p';
  if (tier === 'flagship' && lux >= 500 && batteryPercent >= 40) return '1080p60';
  return '720p60';
}
