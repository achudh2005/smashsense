export type RacketWeightClass = '2U' | '3U' | '4U' | '5U' | '6U';
export type RacketBalance = 'head-light' | 'even' | 'head-heavy';
export type ShaftStiffness = 'flexible' | 'medium' | 'stiff' | 'extra-stiff';

export interface RacketSpec {
  id: string;
  brand: string;
  model: string;
  weightClass: RacketWeightClass;
  balance: RacketBalance;
  stiffness: ShaftStiffness;
  stringModel: string;
  stringTensionLbs: number;
  dateStrungIso: string;
  hoursPlayed: number;
  isPrimary: boolean;
  notes?: string;
}

export interface RacketFleetSummary {
  totalRackets: number;
  primaryRacket: RacketSpec | null;
  avgTensionLbs: number;
  totalHoursPlayed: number;
  highestHoursRacket: RacketSpec | null;
  weightDistribution: Record<RacketWeightClass, number>;
}

const WEIGHT_GRAM_RANGES: Record<RacketWeightClass, [number, number]> = {
  '2U': [90, 94],
  '3U': [85, 89],
  '4U': [80, 84],
  '5U': [75, 79],
  '6U': [70, 74],
};

export function getWeightRangeGrams(weightClass: RacketWeightClass): [number, number] {
  return WEIGHT_GRAM_RANGES[weightClass];
}

export function createRacket(
  input: Omit<RacketSpec, 'id' | 'hoursPlayed' | 'isPrimary'> & {
    id?: string;
    hoursPlayed?: number;
    isPrimary?: boolean;
  }
): RacketSpec {
  if (!input.brand.trim() || !input.model.trim()) {
    throw new Error('Racket brand and model are required.');
  }
  if (input.stringTensionLbs < 16 || input.stringTensionLbs > 38) {
    throw new Error('String tension must be between 16 and 38 lbs.');
  }

  return {
    id: input.id ?? `racket_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    brand: input.brand.trim(),
    model: input.model.trim(),
    weightClass: input.weightClass,
    balance: input.balance,
    stiffness: input.stiffness,
    stringModel: input.stringModel.trim(),
    stringTensionLbs: Math.round(input.stringTensionLbs * 10) / 10,
    dateStrungIso: input.dateStrungIso,
    hoursPlayed: Math.max(0, input.hoursPlayed ?? 0),
    isPrimary: input.isPrimary ?? false,
    notes: input.notes?.trim(),
  };
}

export function logRacketUsage(racket: RacketSpec, additionalHours: number): RacketSpec {
  if (additionalHours < 0) {
    throw new Error('Additional hours cannot be negative.');
  }
  return {
    ...racket,
    hoursPlayed: Math.round((racket.hoursPlayed + additionalHours) * 100) / 100,
  };
}

export function setPrimaryRacket(fleet: RacketSpec[], targetId: string): RacketSpec[] {
  return fleet.map((r) => ({ ...r, isPrimary: r.id === targetId }));
}

export function summarizeRacketFleet(fleet: RacketSpec[]): RacketFleetSummary {
  const weightDistribution: Record<RacketWeightClass, number> = {
    '2U': 0,
    '3U': 0,
    '4U': 0,
    '5U': 0,
    '6U': 0,
  };

  if (fleet.length === 0) {
    return {
      totalRackets: 0,
      primaryRacket: null,
      avgTensionLbs: 0,
      totalHoursPlayed: 0,
      highestHoursRacket: null,
      weightDistribution,
    };
  }

  let totalTension = 0;
  let totalHours = 0;
  let highestHoursRacket: RacketSpec = fleet[0];

  for (const r of fleet) {
    totalTension += r.stringTensionLbs;
    totalHours += r.hoursPlayed;
    weightDistribution[r.weightClass] += 1;
    if (r.hoursPlayed > highestHoursRacket.hoursPlayed) {
      highestHoursRacket = r;
    }
  }

  return {
    totalRackets: fleet.length,
    primaryRacket: fleet.find((r) => r.isPrimary) ?? fleet[0],
    avgTensionLbs: Math.round((totalTension / fleet.length) * 10) / 10,
    totalHoursPlayed: Math.round(totalHours * 100) / 100,
    highestHoursRacket,
    weightDistribution,
  };
}
