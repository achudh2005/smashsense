import { describe, it, expect } from 'vitest';
import { getDriftStrategy } from '../driftAdvisor';

describe('driftAdvisor', () => {
  it('adjusts clear and serve guidance for tailwind drift', () => {
    const withMe = getDriftStrategy('with-me');
    expect(withMe.clearAdjustment).toContain('long');
    expect(getDriftStrategy('none').direction).toBe('none');
  });
});
