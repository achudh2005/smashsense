import { describe, it, expect } from 'vitest';
import { checkSideAsymmetry } from '../asymmetryChecker';

describe('asymmetryChecker', () => {
  it('flags imbalances above 10 percent', () => {
    const balanced = checkSideAsymmetry(100, 96);
    expect(balanced.flagged).toBe(false);

    const imbalanced = checkSideAsymmetry(120, 95);
    expect(imbalanced.flagged).toBe(true);
    expect(imbalanced.strongerSide).toBe('left');
  });
});
