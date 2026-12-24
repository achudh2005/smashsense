import { describe, it, expect } from 'vitest';
import { analyzeServiceFaults } from '../serveFaultRisk';

describe('serveFaultRisk', () => {
  it('identifies primary fault reason and correction cue', () => {
    const res = analyzeServiceFaults(['net', 'long', 'net', 'foot']);
    expect(res.totalFaults).toBe(4);
    expect(res.primaryReason).toBe('net');
    expect(res.correctionCue).toContain('tape');
  });
});
