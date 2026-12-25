export function summarizeMatchClock(totalMatchSec: number, rallyDurationsSec: number[]): {
  activePlaySec: number;
  deadTimeSec: number;
  activeRatioPercent: number;
  avgRestBetweenRalliesSec: number;
} {
  const total = Math.max(0, totalMatchSec);
  const activePlaySec = Math.min(total, rallyDurationsSec.reduce((s, d) => s + Math.max(0, d), 0));
  const deadTimeSec = Math.max(0, total - activePlaySec);
  const activeRatioPercent = total === 0 ? 0 : Math.round((activePlaySec / total) * 1000) / 10;
  const gaps = Math.max(1, rallyDurationsSec.length - 1);
  const avgRestBetweenRalliesSec =
    rallyDurationsSec.length <= 1 ? 0 : Math.round((deadTimeSec / gaps) * 10) / 10;

  return {
    activePlaySec: Math.round(activePlaySec),
    deadTimeSec: Math.round(deadTimeSec),
    activeRatioPercent,
    avgRestBetweenRalliesSec,
  };
}
