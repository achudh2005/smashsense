export interface NoiseCalibrationResult {
  noiseFloorDb: number;
  adaptiveThresholdDb: number;
  snrMarginDb: number;
  environment: 'quiet' | 'normal' | 'loud';
}

export function calibrateAcousticThreshold(ambientSamplesDb: number[], marginDb = 12): NoiseCalibrationResult {
  if (ambientSamplesDb.length === 0) {
    return { noiseFloorDb: -60, adaptiveThresholdDb: -48, snrMarginDb: marginDb, environment: 'quiet' };
  }

  const avg = ambientSamplesDb.reduce((s, v) => s + v, 0) / ambientSamplesDb.length;
  const noiseFloorDb = Math.round(avg * 10) / 10;
  const adaptiveThresholdDb = Math.round((noiseFloorDb + marginDb) * 10) / 10;
  const environment: NoiseCalibrationResult['environment'] =
    noiseFloorDb < -50 ? 'quiet' : noiseFloorDb < -35 ? 'normal' : 'loud';

  return {
    noiseFloorDb,
    adaptiveThresholdDb,
    snrMarginDb: marginDb,
    environment,
  };
}
