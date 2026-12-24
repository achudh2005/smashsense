export interface SideShotRecord {
  side: 'forehand' | 'backhand';
  error: boolean;
}

export interface BackhandExposureReport {
  backhandTargetPercent: number;
  backhandErrorRatePercent: number;
  forehandErrorRatePercent: number;
  errorDifferentialPercent: number;
  vulnerable: boolean;
}

export function analyzeBackhandExposure(records: SideShotRecord[]): BackhandExposureReport {
  if (records.length === 0) {
    return {
      backhandTargetPercent: 0,
      backhandErrorRatePercent: 0,
      forehandErrorRatePercent: 0,
      errorDifferentialPercent: 0,
      vulnerable: false,
    };
  }

  const bh = records.filter((r) => r.side === 'backhand');
  const fh = records.filter((r) => r.side === 'forehand');
  const pct = (n: number, d: number) => (d === 0 ? 0 : Math.round((n / d) * 1000) / 10);

  const bhErr = pct(bh.filter((r) => r.error).length, bh.length);
  const fhErr = pct(fh.filter((r) => r.error).length, fh.length);
  const diff = Math.round((bhErr - fhErr) * 10) / 10;

  return {
    backhandTargetPercent: pct(bh.length, records.length),
    backhandErrorRatePercent: bhErr,
    forehandErrorRatePercent: fhErr,
    errorDifferentialPercent: diff,
    vulnerable: bh.length >= 3 && diff >= 15,
  };
}
