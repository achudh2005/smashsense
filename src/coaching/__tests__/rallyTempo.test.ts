import { describe, it, expect } from 'vitest';
import { analyzeRallyTempo } from '../rallyTempo';

describe('rallyTempo', () => {
  it('classifies slow, moderate, fast, and explosive rally tempos', () => {
    expect(analyzeRallyTempo(10, 20).pace).toBe('slow');
    expect(analyzeRallyTempo(15, 20).pace).toBe('moderate');
    expect(analyzeRallyTempo(20, 20).pace).toBe('fast');
    expect(analyzeRallyTempo(14, 10).pace).toBe('explosive');
  });
});
