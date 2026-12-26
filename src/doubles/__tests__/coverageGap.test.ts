import { describe, it, expect } from 'vitest';
import { evaluatePartnerCoverageGap } from '../coverageGap';

describe('coverageGap', () => {
  it('flags crowded, optimal, and exposed partner spacing', () => {
    expect(evaluatePartnerCoverageGap(2, 2, 2.5, 2.5).status).toBe('crowded');
    expect(evaluatePartnerCoverageGap(1.5, 4, 4.5, 4).status).toBe('optimal');
    expect(evaluatePartnerCoverageGap(0.5, 1, 5.5, 5.5).status).toBe('exposed');
  });
});
