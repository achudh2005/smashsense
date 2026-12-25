import { describe, it, expect } from 'vitest';
import { calculateClipWindow } from '../clipWindowCalc';

describe('clipWindowCalc', () => {
  it('clamps pre-roll and post-roll safely inside video duration', () => {
    expect(calculateClipWindow(2, 60, 4, 3)).toEqual({ startSec: 0, endSec: 5, durationSec: 5 });
    expect(calculateClipWindow(58, 60, 4, 3)).toEqual({ startSec: 54, endSec: 60, durationSec: 6 });
  });
});
