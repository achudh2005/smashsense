export interface ErrorRecord {
  phase: 'serve' | 'return' | 'mid-rally' | 'late-game';
  kind: 'unforced' | 'forced';
}

export interface ErrorRatioReport {
  totalErrors: number;
  unforcedCount: number;
  forcedCount: number;
  unforcedSharePercent: number;
  disciplineScore: number; // 0-100 (higher = fewer unforced errors)
  worstPhase: ErrorRecord['phase'] | null;
}

export function analyzeErrorRatios(errors: ErrorRecord[]): ErrorRatioReport {
  const total = errors.length;
  if (total === 0) {
    return {
      totalErrors: 0,
      unforcedCount: 0,
      forcedCount: 0,
      unforcedSharePercent: 0,
      disciplineScore: 100,
      worstPhase: null,
    };
  }

  const unforcedCount = errors.filter((e) => e.kind === 'unforced').length;
  const forcedCount = total - unforcedCount;
  const unforcedSharePercent = Math.round((unforcedCount / total) * 1000) / 10;

  const phaseCounts = new Map<ErrorRecord['phase'], number>();
  for (const e of errors) {
    phaseCounts.set(e.phase, (phaseCounts.get(e.phase) ?? 0) + 1);
  }
  const worstPhase =
    Array.from(phaseCounts.entries()).sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;

  const disciplineScore = Math.max(0, Math.min(100, Math.round(100 - unforcedSharePercent)));

  return {
    totalErrors: total,
    unforcedCount,
    forcedCount,
    unforcedSharePercent,
    disciplineScore,
    worstPhase,
  };
}
