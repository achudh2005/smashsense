export interface ReflectionEntry {
  composureScore: number; // 1-10
  focusScore: number; // 1-10
  energyScore: number; // 1-10
  tacticalExecutionScore: number; // 1-10
  whatWorked: string;
  oneThingToImprove: string;
}

export interface ReflectionSummary {
  overallMentalScore: number; // 1-10
  lowestDimension: 'composure' | 'focus' | 'energy' | 'tacticalExecution';
  summaryLine: string;
}

export function summarizeReflection(entry: ReflectionEntry): ReflectionSummary {
  const dims: Array<{ key: ReflectionSummary['lowestDimension']; val: number }> = [
    { key: 'composure', val: Math.min(10, Math.max(1, entry.composureScore)) },
    { key: 'focus', val: Math.min(10, Math.max(1, entry.focusScore)) },
    { key: 'energy', val: Math.min(10, Math.max(1, entry.energyScore)) },
    { key: 'tacticalExecution', val: Math.min(10, Math.max(1, entry.tacticalExecutionScore)) },
  ];
  const avg = dims.reduce((s, d) => s + d.val, 0) / dims.length;
  const lowest = [...dims].sort((a, b) => a.val - b.val)[0].key;

  return {
    overallMentalScore: Math.round(avg * 10) / 10,
    lowestDimension: lowest,
    summaryLine: `Mental rating ${Math.round(avg * 10) / 10}/10 — priority focus: ${lowest}.`,
  };
}
