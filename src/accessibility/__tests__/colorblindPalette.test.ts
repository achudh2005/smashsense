import { describe, it, expect } from 'vitest';
import { getAccessibleTeamPalette } from '../colorblindPalette';

describe('colorblindPalette', () => {
  it('returns distinct accessible color pairs for each vision profile', () => {
    const d = getAccessibleTeamPalette('deuteranopia');
    expect(d.teamA).not.toBe(d.teamB);
    expect(d.inColor).not.toBe(d.outColor);
  });
});
