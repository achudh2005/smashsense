export function estimateTournamentBudget(input: {
  players: number;
  entryFee: number;
  courtCosts: number;
  shuttleCosts: number;
  prizePool: number;
}): { grossRevenue: number; totalCosts: number; netSurplus: number; breakEvenPlayers: number } {
  const grossRevenue = Math.max(0, input.players) * Math.max(0, input.entryFee);
  const totalCosts =
    Math.max(0, input.courtCosts) + Math.max(0, input.shuttleCosts) + Math.max(0, input.prizePool);
  const netSurplus = Math.round((grossRevenue - totalCosts) * 100) / 100;
  const breakEvenPlayers = input.entryFee <= 0 ? 0 : Math.ceil(totalCosts / input.entryFee);

  return {
    grossRevenue: Math.round(grossRevenue * 100) / 100,
    totalCosts: Math.round(totalCosts * 100) / 100,
    netSurplus,
    breakEvenPlayers,
  };
}
