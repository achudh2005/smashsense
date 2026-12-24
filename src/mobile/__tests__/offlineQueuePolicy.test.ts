import { describe, it, expect } from 'vitest';
import { getRetryDelayMs, shouldQueueOffline } from '../offlineQueuePolicy';

describe('offlineQueuePolicy', () => {
  it('computes capped exponential backoff and offline queueing', () => {
    expect(getRetryDelayMs(0)).toBe(1000);
    expect(getRetryDelayMs(2)).toBe(4000);
    expect(getRetryDelayMs(10)).toBe(30000);
    expect(shouldQueueOffline(false, 10)).toBe(true);
    expect(shouldQueueOffline(true, 5, 5)).toBe(false);
  });
});
