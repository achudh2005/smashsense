export interface TrainingLoadEntry {
  dateIso: string;
  durationMinutes: number;
  rpe: number; // 1-10 perceived exertion
}

export interface AcwrReport {
  acuteLoad: number; // 7-day rolling load
  chronicLoad: number; // 28-day weekly avg load
  ratio: number;
  zone: 'undertraining' | 'sweet-spot' | 'caution' | 'danger-spike';
  guidance: string;
}

export function calculateAcwr(entries: TrainingLoadEntry[], referenceDateIso: string): AcwrReport {
  const refMs = Date.parse(referenceDateIso);
  const dayMs = 86_400_000;

  let acuteSum = 0;
  let chronicSum = 0;

  for (const e of entries) {
    const ageDays = (refMs - Date.parse(e.dateIso)) / dayMs;
    if (ageDays < 0 || ageDays > 28) continue;
    const load = Math.max(0, e.durationMinutes) * Math.min(10, Math.max(1, e.rpe));
    chronicSum += load;
    if (ageDays <= 7) {
      acuteSum += load;
    }
  }

  const acuteLoad = Math.round(acuteSum);
  const chronicLoad = Math.round(chronicSum / 4);
  const ratio = chronicLoad > 0 ? Math.round((acuteLoad / chronicLoad) * 100) / 100 : acuteLoad > 0 ? 1.5 : 0;

  let zone: AcwrReport['zone'];
  let guidance: string;
  if (ratio < 0.8) {
    zone = 'undertraining';
    guidance = 'Workload is light. Safe to add an extra drill or match session.';
  } else if (ratio <= 1.3) {
    zone = 'sweet-spot';
    guidance = 'Optimal progression zone with low injury risk.';
  } else if (ratio <= 1.5) {
    zone = 'caution';
    guidance = 'Load is climbing fast. Prioritize sleep, mobility, and a lighter day.';
  } else {
    zone = 'danger-spike';
    guidance = 'High injury-risk spike detected (>1.5). Reduce match volume for 3–5 days.';
  }

  return { acuteLoad, chronicLoad, ratio, zone, guidance };
}
