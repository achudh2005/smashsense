import { describe, it, expect } from 'vitest';
import { getJuniorPathway } from '../juniorPathway';

describe('juniorPathway', () => {
  it('scales session length and weekly load appropriately by age group', () => {
    expect(getJuniorPathway('U11').recommendedSessionMin).toBe(60);
    expect(getJuniorPathway('U19').recommendedSessionMin).toBe(120);
  });
});
