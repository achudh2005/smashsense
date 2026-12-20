export type StringCategory = 'repulsion' | 'durability' | 'control' | 'hybrid';

export interface TensionPredictionInput {
  initialTensionLbs: number;
  daysSinceStrung: number;
  hoursPlayed: number;
  smashesHit?: number;
  category: StringCategory;
}

export interface TensionPredictionResult {
  estimatedTensionLbs: number;
  estimatedTensionKg: number;
  tensionLostLbs: number;
  lossPercent: number;
  status: 'fresh' | 'optimal' | 'softening' | 'restring-soon' | 'dead';
  recommendation: string;
}

const DAILY_DECAY_RATE: Record<StringCategory, number> = {
  repulsion: 0.0085,
  durability: 0.0055,
  control: 0.007,
  hybrid: 0.0068,
};

const HOURLY_LOSS_FACTOR: Record<StringCategory, number> = {
  repulsion: 0.095,
  durability: 0.06,
  control: 0.075,
  hybrid: 0.072,
};

export function lbsToKg(lbs: number): number {
  return Math.round(lbs * 0.453592 * 10) / 10;
}

export function predictStringTension(input: TensionPredictionInput): TensionPredictionResult {
  const days = Math.max(0, input.daysSinceStrung);
  const hours = Math.max(0, input.hoursPlayed);
  const smashes = Math.max(0, input.smashesHit ?? 0);

  // Time-based relaxation (exponential asymptote toward 72% of initial tension)
  const floorTension = input.initialTensionLbs * 0.72;
  const decay = DAILY_DECAY_RATE[input.category];
  const afterTime = floorTension + (input.initialTensionLbs - floorTension) * Math.exp(-decay * days);

  // Play-induced creep + smash shock loss
  const playLoss = hours * HOURLY_LOSS_FACTOR[input.category] + smashes * 0.0018;
  const estimatedTensionLbs = Math.max(
    14,
    Math.round((afterTime - playLoss) * 10) / 10
  );

  const tensionLostLbs = Math.round((input.initialTensionLbs - estimatedTensionLbs) * 10) / 10;
  const lossPercent = Math.round((tensionLostLbs / input.initialTensionLbs) * 1000) / 10;

  let status: TensionPredictionResult['status'];
  let recommendation: string;

  if (lossPercent < 4) {
    status = 'fresh';
    recommendation = 'Strings are freshly settled with crisp snap and high repulsion.';
  } else if (lossPercent < 10) {
    status = 'optimal';
    recommendation = 'Tension is in the sweet spot for balanced control and power.';
  } else if (lossPercent < 16) {
    status = 'softening';
    recommendation = 'Strings are softening slightly; expect more power and slightly less pinpoint control.';
  } else if (lossPercent < 22) {
    status = 'restring-soon';
    recommendation = 'Significant tension loss detected. Schedule a restring before your next tournament.';
  } else {
    status = 'dead';
    recommendation = 'String bed is likely dead or mushy. Restring recommended immediately.';
  }

  return {
    estimatedTensionLbs,
    estimatedTensionKg: lbsToKg(estimatedTensionLbs),
    tensionLostLbs,
    lossPercent,
    status,
    recommendation,
  };
}
