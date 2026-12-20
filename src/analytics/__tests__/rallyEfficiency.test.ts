import { describe, it, expect } from 'vitest';
import { analyzeRallyEfficiency } from '../rallyEfficiency';

describe('rallyEfficiency', () => {
  it('identifies optimal and weak rally length buckets', () => {
    const res = analyzeRallyEfficiency([
      { shots: 2, won: true },
      { shots: 3, won: true },
      { shots: 12, won: false },
      { shots: 18, won: false },
    ]);
    expect(res.bestBucket).toBe('1–3');
    expect(res.avgRallyLength).toBe(8.8);
  });
});
