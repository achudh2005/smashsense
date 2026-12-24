export type ServiceFaultReason = 'height' | 'foot' | 'net' | 'long' | 'wide';

export interface ServiceFaultReport {
  totalFaults: number;
  primaryReason: ServiceFaultReason | null;
  correctionCue: string;
}

const CUES: Record<ServiceFaultReason, string> = {
  height: 'Keep contact strictly below 1.15 m; bend knees slightly on serve setup.',
  foot: 'Anchor both feet flat on the court until shuttle leaves the strings.',
  net: 'Add 5–10 cm vertical margin over the white net tape on short serves.',
  long: 'Take pace off flick serves and use higher apex to drop inside the back line.',
  wide: 'Aim closer to the T-line center target rather than outer sidelines.',
};

export function analyzeServiceFaults(faults: ServiceFaultReason[]): ServiceFaultReport {
  if (faults.length === 0) {
    return { totalFaults: 0, primaryReason: null, correctionCue: 'Clean serving—zero faults logged.' };
  }

  const counts = new Map<ServiceFaultReason, number>();
  for (const f of faults) counts.set(f, (counts.get(f) ?? 0) + 1);
  const primaryReason = Array.from(counts.entries()).sort((a, b) => b[1] - a[1])[0][0];

  return {
    totalFaults: faults.length,
    primaryReason,
    correctionCue: CUES[primaryReason],
  };
}
