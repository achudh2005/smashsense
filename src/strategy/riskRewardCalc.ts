export interface ShotOptionEv {
  name: string;
  winProbIfIn: number; // 0..1
  errorProb: number; // 0..1
}

export interface ShotEvResult {
  name: string;
  expectedValue: number; // -1 to +1
}

export function rankShotsByExpectedValue(options: ShotOptionEv[]): ShotEvResult[] {
  return options
    .map((o) => {
      const pErr = Math.max(0, Math.min(1, o.errorProb));
      const pWin = Math.max(0, Math.min(1, o.winProbIfIn));
      const inProb = 1 - pErr;
      // EV = (+1 * P(in & win)) + (-1 * P(in & lose)) + (-1 * P(error))
      const ev = inProb * (2 * pWin - 1) - pErr;
      return {
        name: o.name,
        expectedValue: Math.round(ev * 1000) / 1000,
      };
    })
    .sort((a, b) => b.expectedValue - a.expectedValue);
}
