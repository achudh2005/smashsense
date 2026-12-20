export interface ConsistencyReport {
  consistencyScore: number; // 0-100
  longestWinRun: number;
  longestLossRun: number;
  leadChanges: number;
  volatilitySd: number;
}

/**
 * Evaluates match consistency from an ordered boolean array of rally outcomes (true = won).
 */
export function evaluateMatchConsistency(outcomes: boolean[]): ConsistencyReport {
  if (outcomes.length === 0) {
    return { consistencyScore: 100, longestWinRun: 0, longestLossRun: 0, leadChanges: 0, volatilitySd: 0 };
  }

  let longestWin = 0;
  let longestLoss = 0;
  let curWin = 0;
  let curLoss = 0;
  let diff = 0;
  let prevSign = 0;
  let leadChanges = 0;
  const diffs: number[] = [];

  for (const won of outcomes) {
    if (won) {
      curWin += 1;
      curLoss = 0;
      diff += 1;
    } else {
      curLoss += 1;
      curWin = 0;
      diff -= 1;
    }
    if (curWin > longestWin) longestWin = curWin;
    if (curLoss > longestLoss) longestLoss = curLoss;
    diffs.push(diff);

    const sign = diff > 0 ? 1 : diff < 0 ? -1 : 0;
    if (sign !== 0 && prevSign !== 0 && sign !== prevSign) {
      leadChanges += 1;
    }
    if (sign !== 0) prevSign = sign;
  }

  const mean = diffs.reduce((a, b) => a + b, 0) / diffs.length;
  const variance = diffs.reduce((s, d) => s + Math.pow(d - mean, 2), 0) / diffs.length;
  const volatilitySd = Math.round(Math.sqrt(variance) * 100) / 100;
  const consistencyScore = Math.max(0, Math.min(100, Math.round(100 - longestLoss * 8 - leadChanges * 4)));

  return {
    consistencyScore,
    longestWinRun: longestWin,
    longestLossRun: longestLoss,
    leadChanges,
    volatilitySd,
  };
}
