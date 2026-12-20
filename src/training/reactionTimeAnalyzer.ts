export interface ReactionTimeReport {
  validTrials: number;
  falseStarts: number;
  meanMs: number;
  medianMs: number;
  bestMs: number;
  worstMs: number;
  rating: 'elite' | 'sharp' | 'average' | 'developing';
}

export function analyzeReactionTimes(samplesMs: number[], minValidMs = 120): ReactionTimeReport {
  const falseStarts = samplesMs.filter((t) => t < minValidMs).length;
  const valid = samplesMs.filter((t) => t >= minValidMs).sort((a, b) => a - b);

  if (valid.length === 0) {
    return {
      validTrials: 0,
      falseStarts,
      meanMs: 0,
      medianMs: 0,
      bestMs: 0,
      worstMs: 0,
      rating: 'developing',
    };
  }

  const meanMs = Math.round(valid.reduce((s, v) => s + v, 0) / valid.length);
  const mid = Math.floor(valid.length / 2);
  const medianMs = valid.length % 2 === 1 ? valid[mid] : Math.round((valid[mid - 1] + valid[mid]) / 2);

  let rating: ReactionTimeReport['rating'];
  if (meanMs <= 210) rating = 'elite';
  else if (meanMs <= 265) rating = 'sharp';
  else if (meanMs <= 340) rating = 'average';
  else rating = 'developing';

  return {
    validTrials: valid.length,
    falseStarts,
    meanMs,
    medianMs,
    bestMs: valid[0],
    worstMs: valid[valid.length - 1],
    rating,
  };
}
