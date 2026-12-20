export type CourtSurface = 'wood' | 'synthetic-mat' | 'cement' | 'acrylic';

export interface ShoeUsageInput {
  brand: string;
  model: string;
  hoursPlayed: number;
  estimatedKmCovered?: number;
  surface: CourtSurface;
}

export interface ShoeLifespanResult {
  wearPercent: number;
  remainingHours: number;
  status: 'fresh' | 'healthy' | 'monitor' | 'replace-soon' | 'worn-out';
  advice: string;
}

const MAX_HOURS_BY_SURFACE: Record<CourtSurface, number> = {
  'synthetic-mat': 180,
  wood: 165,
  acrylic: 130,
  cement: 95,
};

export function evaluateShoeLifespan(input: ShoeUsageInput): ShoeLifespanResult {
  const maxHours = MAX_HOURS_BY_SURFACE[input.surface];
  const hours = Math.max(0, input.hoursPlayed);
  const kmBonusWear = input.estimatedKmCovered ? Math.max(0, input.estimatedKmCovered - hours * 2.5) * 0.25 : 0;
  const effectiveHours = hours + kmBonusWear;
  const wearPercent = Math.min(100, Math.round((effectiveHours / maxHours) * 100));
  const remainingHours = Math.max(0, Math.round((maxHours - effectiveHours) * 10) / 10);

  let status: ShoeLifespanResult['status'];
  let advice: string;

  if (wearPercent < 25) {
    status = 'fresh';
    advice = 'Midsole cushioning and outsole grip are near peak performance.';
  } else if (wearPercent < 60) {
    status = 'healthy';
    advice = 'Normal wear. Wipe soles with a damp cloth before play for maximum traction.';
  } else if (wearPercent < 80) {
    status = 'monitor';
    advice = 'Inspect heel cushioning and lateral forefoot tread for flattening.';
  } else if (wearPercent < 95) {
    status = 'replace-soon';
    advice = 'Cushioning is degrading, increasing knee and Achilles impact load.';
  } else {
    status = 'worn-out';
    advice = 'Replace court shoes soon to avoid slips and joint strain.';
  }

  return { wearPercent, remainingHours, status, advice };
}
