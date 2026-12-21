import { describe, it, expect } from 'vitest';
import { detectMentalResetTrigger } from '../resetTrigger';

describe('resetTrigger', () => {
  it('triggers on 4 straight lost points or 2 straight unforced errors', () => {
    expect(
      detectMentalResetTrigger([
        { won: true },
        { won: false, unforcedError: true },
        { won: false, unforcedError: true },
      ]).triggered
    ).toBe(true);

    expect(
      detectMentalResetTrigger([{ won: true }, { won: false }, { won: true }]).triggered
    ).toBe(false);
  });
});
