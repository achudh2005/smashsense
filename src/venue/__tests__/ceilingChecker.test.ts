import { describe, it, expect } from 'vitest';
import { checkCeilingHeight } from '../ceilingChecker';

describe('ceilingChecker', () => {
  it('checks ceiling clearance tiers for high lobs and BWF standards', () => {
    expect(checkCeilingHeight(5.2).allowsHighLobs).toBe(false);
    expect(checkCeilingHeight(8.0).tier).toBe('club');
    expect(checkCeilingHeight(9.5).tier).toBe('international');
  });
});
