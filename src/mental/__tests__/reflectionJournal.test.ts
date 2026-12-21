import { describe, it, expect } from 'vitest';
import { summarizeReflection } from '../reflectionJournal';

describe('reflectionJournal', () => {
  it('computes average mental score and flags lowest dimension', () => {
    const res = summarizeReflection({
      composureScore: 8,
      focusScore: 5,
      energyScore: 7,
      tacticalExecutionScore: 8,
      whatWorked: 'Deep clears',
      oneThingToImprove: 'Late-game focus',
    });
    expect(res.overallMentalScore).toBe(7);
    expect(res.lowestDimension).toBe('focus');
  });
});
