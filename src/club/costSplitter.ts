export interface CostSplitInput {
  courtRentalFee: number;
  shuttleCost: number;
  lightingFee?: number;
  players: Array<{ name: string; minutesPlayed: number }>;
  mode: 'equal' | 'by-playtime';
}

export interface PlayerFeeShare {
  name: string;
  amount: number;
  sharePercent: number;
}

export interface CostSplitReport {
  totalCost: number;
  shares: PlayerFeeShare[];
}

export function splitSessionCosts(input: CostSplitInput): CostSplitReport {
  const totalCost =
    Math.max(0, input.courtRentalFee) +
    Math.max(0, input.shuttleCost) +
    Math.max(0, input.lightingFee ?? 0);

  if (input.players.length === 0) {
    return { totalCost: Math.round(totalCost * 100) / 100, shares: [] };
  }

  const totalMinutes = input.players.reduce((s, p) => s + Math.max(0, p.minutesPlayed), 0);
  const useEqual = input.mode === 'equal' || totalMinutes === 0;

  const shares: PlayerFeeShare[] = input.players.map((p) => {
    const ratio = useEqual ? 1 / input.players.length : Math.max(0, p.minutesPlayed) / totalMinutes;
    return {
      name: p.name,
      amount: Math.round(totalCost * ratio * 100) / 100,
      sharePercent: Math.round(ratio * 1000) / 10,
    };
  });

  return {
    totalCost: Math.round(totalCost * 100) / 100,
    shares,
  };
}
