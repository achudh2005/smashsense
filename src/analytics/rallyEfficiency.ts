export interface RallyLengthOutcome {
  shots: number;
  won: boolean;
}

export interface RallyBucketStat {
  label: '1–3' | '4–6' | '7–10' | '11–15' | '16+';
  total: number;
  won: number;
  winRatePercent: number;
}

export interface RallyEfficiencyReport {
  buckets: RallyBucketStat[];
  bestBucket: RallyBucketStat['label'] | null;
  worstBucket: RallyBucketStat['label'] | null;
  avgRallyLength: number;
}

function getBucketLabel(shots: number): RallyBucketStat['label'] {
  if (shots <= 3) return '1–3';
  if (shots <= 6) return '4–6';
  if (shots <= 10) return '7–10';
  if (shots <= 15) return '11–15';
  return '16+';
}

export function analyzeRallyEfficiency(rallies: RallyLengthOutcome[]): RallyEfficiencyReport {
  const labels: RallyBucketStat['label'][] = ['1–3', '4–6', '7–10', '11–15', '16+'];
  const map = new Map<RallyBucketStat['label'], { total: number; won: number }>();
  for (const l of labels) map.set(l, { total: 0, won: 0 });

  let shotSum = 0;
  for (const r of rallies) {
    const label = getBucketLabel(Math.max(1, r.shots));
    const entry = map.get(label)!;
    entry.total += 1;
    if (r.won) entry.won += 1;
    shotSum += Math.max(1, r.shots);
  }

  const buckets: RallyBucketStat[] = labels.map((label) => {
    const e = map.get(label)!;
    return {
      label,
      total: e.total,
      won: e.won,
      winRatePercent: e.total === 0 ? 0 : Math.round((e.won / e.total) * 1000) / 10,
    };
  });

  const nonEmpty = buckets.filter((b) => b.total > 0);
  const sorted = [...nonEmpty].sort((a, b) => b.winRatePercent - a.winRatePercent);

  return {
    buckets,
    bestBucket: sorted[0]?.label ?? null,
    worstBucket: sorted[sorted.length - 1]?.label ?? null,
    avgRallyLength: rallies.length === 0 ? 0 : Math.round((shotSum / rallies.length) * 10) / 10,
  };
}
