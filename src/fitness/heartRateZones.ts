export interface HeartRateZone {
  zone: 1 | 2 | 3 | 4 | 5;
  label: string;
  minBpm: number;
  maxBpm: number;
  badmintonContext: string;
}

/**
 * Calculates heart rate training zones using the Karvonen (HR Reserve) method
 * when restingHr is provided, or standard %HRmax otherwise.
 */
export function calculateHeartRateZones(ageYears: number, restingHr?: number): {
  maxHr: number;
  zones: HeartRateZone[];
} {
  const maxHr = Math.round(208 - 0.7 * Math.max(10, Math.min(95, ageYears)));
  const bpmAt = (pct: number) =>
    restingHr !== undefined
      ? Math.round(restingHr + (maxHr - restingHr) * pct)
      : Math.round(maxHr * pct);

  const zones: HeartRateZone[] = [
    { zone: 1, label: 'Recovery', minBpm: bpmAt(0.5), maxBpm: bpmAt(0.6), badmintonContext: 'Warm-up, cool-down, between-game walking' },
    { zone: 2, label: 'Aerobic Base', minBpm: bpmAt(0.6), maxBpm: bpmAt(0.7), badmintonContext: 'Steady knock-up, easy club rallies' },
    { zone: 3, label: 'Tempo Endurance', minBpm: bpmAt(0.7), maxBpm: bpmAt(0.8), badmintonContext: 'Sustained rally pacing & multi-shuttle drills' },
    { zone: 4, label: 'Lactate Threshold', minBpm: bpmAt(0.8), maxBpm: bpmAt(0.9), badmintonContext: 'High-intensity singles rallies & fast footwork' },
    { zone: 5, label: 'Anaerobic Peak', minBpm: bpmAt(0.9), maxBpm: maxHr, badmintonContext: 'Explosive jump smashes & marathon 20+ shot points' },
  ];

  return { maxHr, zones };
}
