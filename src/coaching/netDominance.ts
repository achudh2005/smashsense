export interface NetPlayMetrics {
  netWinners: number;
  forcedOpponentLifts: number;
  netErrors: number;
}

export function calculateNetDominance(metrics: NetPlayMetrics): {
  score: number; // 0-100
  rating: 'dominant' | 'competitive' | 'struggling';
} {
  const positive = metrics.netWinners * 2 + metrics.forcedOpponentLifts;
  const negative = metrics.netErrors * 2;
  const total = positive + negative;
  if (total === 0) return { score: 50, rating: 'competitive' };

  const score = Math.max(0, Math.min(100, Math.round((positive / total) * 100)));
  const rating = score >= 68 ? 'dominant' : score >= 45 ? 'competitive' : 'struggling';
  return { score, rating };
}
