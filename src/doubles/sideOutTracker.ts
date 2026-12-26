export function analyzeSideOutMomentum(serveResults: boolean[]): {
  holdsCount: number;
  sideOutsCount: number;
  holdRatePercent: number;
  maxHoldRun: number;
} {
  if (serveResults.length === 0) {
    return { holdsCount: 0, sideOutsCount: 0, holdRatePercent: 0, maxHoldRun: 0 };
  }
  const holds = serveResults.filter(Boolean).length;
  let maxRun = 0;
  let cur = 0;
  for (const h of serveResults) {
    if (h) {
      cur += 1;
      if (cur > maxRun) maxRun = cur;
    } else {
      cur = 0;
    }
  }
  return {
    holdsCount: holds,
    sideOutsCount: serveResults.length - holds,
    holdRatePercent: Math.round((holds / serveResults.length) * 1000) / 10,
    maxHoldRun: maxRun,
  };
}
