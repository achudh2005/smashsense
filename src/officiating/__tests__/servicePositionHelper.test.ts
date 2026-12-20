import { describe, it, expect } from 'vitest';
import { getServiceCourtSide } from '../servicePositionHelper';

describe('servicePositionHelper', () => {
  it('assigns right-even for even scores and left-odd for odd scores', () => {
    expect(getServiceCourtSide(0).servingCourt).toBe('right-even');
    expect(getServiceCourtSide(14).scoreIsEven).toBe(true);
    expect(getServiceCourtSide(11).servingCourt).toBe('left-odd');
  });
});
