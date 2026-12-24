export interface StorageEstimate {
  estimatedKb: number;
  estimatedMb: number;
  nearLimit: boolean;
}

export function estimateSmashSenseStorage(matchesCount: number, eventsCount: number): StorageEstimate {
  const kb = Math.max(0, matchesCount) * 8 + Math.max(0, eventsCount) * 0.4;
  const estimatedKb = Math.round(kb * 10) / 10;
  const estimatedMb = Math.round((kb / 1024) * 100) / 100;
  return {
    estimatedKb,
    estimatedMb,
    nearLimit: estimatedMb >= 25,
  };
}
