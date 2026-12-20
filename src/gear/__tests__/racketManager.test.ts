import { describe, it, expect } from 'vitest';
import {
  createRacket,
  getWeightRangeGrams,
  logRacketUsage,
  setPrimaryRacket,
  summarizeRacketFleet,
} from '../racketManager';

describe('racketManager', () => {
  it('creates a valid racket and rejects invalid tension', () => {
    const r = createRacket({
      id: 'r1',
      brand: 'Yonex',
      model: 'Astrox 88D Pro',
      weightClass: '4U',
      balance: 'head-heavy',
      stiffness: 'stiff',
      stringModel: 'BG80',
      stringTensionLbs: 27,
      dateStrungIso: '2026-12-01',
    });
    expect(r.brand).toBe('Yonex');
    expect(getWeightRangeGrams('4U')).toEqual([80, 84]);
    expect(() =>
      createRacket({
        brand: 'Yonex',
        model: 'Test',
        weightClass: '4U',
        balance: 'even',
        stiffness: 'medium',
        stringModel: 'BG65',
        stringTensionLbs: 50,
        dateStrungIso: '2026-12-01',
      })
    ).toThrow();
  });

  it('logs usage, switches primary, and summarizes fleet', () => {
    const r1 = logRacketUsage(
      createRacket({
        id: 'r1',
        brand: 'Yonex',
        model: 'Nanoflare 1000Z',
        weightClass: '4U',
        balance: 'head-light',
        stiffness: 'extra-stiff',
        stringModel: 'Exbolt 65',
        stringTensionLbs: 26,
        dateStrungIso: '2026-12-01',
        isPrimary: true,
      }),
      4.5
    );
    const r2 = createRacket({
      id: 'r2',
      brand: 'Victor',
      model: 'Thruster Ryuga II',
      weightClass: '3U',
      balance: 'head-heavy',
      stiffness: 'stiff',
      stringModel: 'VBS-66N',
      stringTensionLbs: 28,
      dateStrungIso: '2026-12-02',
      hoursPlayed: 8,
    });
    const fleet = setPrimaryRacket([r1, r2], 'r2');
    const summary = summarizeRacketFleet(fleet);

    expect(summary.totalRackets).toBe(2);
    expect(summary.primaryRacket?.id).toBe('r2');
    expect(summary.avgTensionLbs).toBe(27);
    expect(summary.totalHoursPlayed).toBe(12.5);
    expect(summary.highestHoursRacket?.id).toBe('r2');
    expect(summary.weightDistribution['4U']).toBe(1);
    expect(summary.weightDistribution['3U']).toBe(1);
  });
});
