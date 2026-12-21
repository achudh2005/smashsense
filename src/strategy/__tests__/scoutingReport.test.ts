import { describe, it, expect } from 'vitest';
import { buildScoutingReport } from '../scoutingReport';

describe('scoutingReport', () => {
  it('generates targeted threat, weakness, and tactics from stats', () => {
    const brief = buildScoutingReport({
      opponentName: 'Arjun',
      backhandErrorRatePercent: 48,
      smashWinRatePercent: 65,
      shortServePercent: 80,
      longRallyWinRatePercent: 35,
    });
    expect(brief.primaryThreat).toContain('smash');
    expect(brief.primaryWeakness).toContain('Backhand');
    expect(brief.keyTactics).toHaveLength(3);
  });
});
