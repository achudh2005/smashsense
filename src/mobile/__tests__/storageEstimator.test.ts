import { describe, it, expect } from 'vitest';
import { estimateSmashSenseStorage } from '../storageEstimator';

describe('storageEstimator', () => {
  it('estimates compact stats-only IndexedDB footprint', () => {
    const res = estimateSmashSenseStorage(50, 2000);
    expect(res.estimatedKb).toBe(1200);
    expect(res.nearLimit).toBe(false);
  });
});
