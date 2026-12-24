export function getRetryDelayMs(attempt: number, baseMs = 1000, maxMs = 30000): number {
  const exp = Math.max(0, Math.floor(attempt));
  return Math.min(maxMs, baseMs * Math.pow(2, exp));
}

export function shouldQueueOffline(isOnline: boolean, attempt: number, maxRetries = 5): boolean {
  if (!isOnline) return true;
  return attempt < maxRetries;
}
