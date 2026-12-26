import { describe, it, expect } from 'vitest';
import { recommendMixedFormation } from '../mixedFormation';

describe('mixedFormation', () => {
  it('returns clear positioning advice for every mixed doubles phase', () => {
    expect(recommendMixedFormation('attack')).toContain('net tape');
    expect(recommendMixedFormation('defense')).toContain('side-by-side');
  });
});
