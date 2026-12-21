import { describe, it, expect } from 'vitest';
import { verifyNetHeight } from '../netHeightChecker';

describe('netHeightChecker', () => {
  it('validates official 1.524m center and 1.55m post heights', () => {
    expect(verifyNetHeight(1.524, 1.55).compliant).toBe(true);
    const low = verifyNetHeight(1.48, 1.55);
    expect(low.compliant).toBe(false);
    expect(low.adjustment).toContain('tighten net cord');
  });
});
