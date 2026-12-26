import { describe, it, expect } from 'vitest';
import { estimateTournamentBudget } from '../tournamentBudget';

describe('tournamentBudget', () => {
  it('calculates revenue, costs, net surplus, and break-even count', () => {
    const res = estimateTournamentBudget({
      players: 32,
      entryFee: 25,
      courtCosts: 300,
      shuttleCosts: 150,
      prizePool: 250,
    });
    expect(res.grossRevenue).toBe(800);
    expect(res.totalCosts).toBe(700);
    expect(res.netSurplus).toBe(100);
    expect(res.breakEvenPlayers).toBe(28);
  });
});
