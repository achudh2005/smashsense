import { describe, it, expect } from 'vitest';
import { rankPartnerChemistry } from '../partnerChemistry';

describe('partnerChemistry', () => {
  it('ranks doubles partners by win rate and point margin', () => {
    const ranked = rankPartnerChemistry([
      { partner: 'Kiran', won: true, pointMargin: 6 },
      { partner: 'Kiran', won: true, pointMargin: 4 },
      { partner: 'Dev', won: true, pointMargin: 2 },
      { partner: 'Dev', won: false, pointMargin: -4 },
    ]);
    expect(ranked[0].partner).toBe('Kiran');
    expect(ranked[0].winRatePercent).toBe(100);
    expect(ranked[0].avgPointMargin).toBe(5);
  });
});
