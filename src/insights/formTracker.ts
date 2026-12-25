export interface FormSummary {
  last5: string;
  currentStreak: string;
  bestWinStreak: number;
}

export function summarizeRecentForm(results: boolean[]): FormSummary {
  if (results.length === 0) {
    return { last5: '', currentStreak: 'None', bestWinStreak: 0 };
  }

  const last5 = results.slice(-5).map((w) => (w ? 'W' : 'L')).join('-');
  let best = 0;
  let cur = 0;
  for (const w of results) {
    if (w) {
      cur += 1;
      if (cur > best) best = cur;
    } else {
      cur = 0;
    }
  }

  const last = results[results.length - 1];
  let streakLen = 0;
  for (let i = results.length - 1; i >= 0; i--) {
    if (results[i] === last) streakLen += 1;
    else break;
  }

  return {
    last5,
    currentStreak: `${last ? 'W' : 'L'}${streakLen}`,
    bestWinStreak: best,
  };
}
