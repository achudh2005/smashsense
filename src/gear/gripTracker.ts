export type GripType = 'pu-overgrip' | 'towel-grip' | 'replacement-grip';
export type HumidityLevel = 'low' | 'moderate' | 'high';

export interface GripStatusInput {
  type: GripType;
  sessionsPlayed: number;
  hoursPlayed: number;
  humidity: HumidityLevel;
  heavySweat?: boolean;
}

export interface GripHealthResult {
  wearPercent: number;
  remainingSessions: number;
  needsReplacement: boolean;
  urgency: 'good' | 'soon' | 'replace-now';
  tip: string;
}

const BASE_MAX_HOURS: Record<GripType, number> = {
  'pu-overgrip': 10,
  'towel-grip': 8,
  'replacement-grip': 30,
};

const HUMIDITY_MULTIPLIER: Record<HumidityLevel, number> = {
  low: 1.15,
  moderate: 1.0,
  high: 0.78,
};

export function evaluateGripHealth(input: GripStatusInput): GripHealthResult {
  const sweatFactor = input.heavySweat ? 0.8 : 1.0;
  const maxHours = BASE_MAX_HOURS[input.type] * HUMIDITY_MULTIPLIER[input.humidity] * sweatFactor;
  const wearPercent = Math.min(100, Math.round((Math.max(0, input.hoursPlayed) / maxHours) * 100));
  const remainingHours = Math.max(0, maxHours - Math.max(0, input.hoursPlayed));
  const avgSessionHours =
    input.sessionsPlayed > 0 ? Math.max(0.75, input.hoursPlayed / input.sessionsPlayed) : 1.5;
  const remainingSessions = Math.floor(remainingHours / avgSessionHours);

  let urgency: GripHealthResult['urgency'];
  let tip: string;

  if (wearPercent < 65) {
    urgency = 'good';
    tip = 'Grip tackiness is solid. Air out your racket bag after play to prolong lifespan.';
  } else if (wearPercent < 90) {
    urgency = 'soon';
    tip = 'Grip is showing wear. Carry a spare overgrip to prevent slipping on smashes.';
  } else {
    urgency = 'replace-now';
    tip = 'Grip has lost traction and hygiene. Replace before your next match.';
  }

  return {
    wearPercent,
    remainingSessions,
    needsReplacement: wearPercent >= 90,
    urgency,
    tip,
  };
}
