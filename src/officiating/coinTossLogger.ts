export type TossChoice = 'serve' | 'receive' | 'side-near' | 'side-far';

export interface CoinTossOutcome {
  winner: 'A' | 'B';
  loser: 'A' | 'B';
  winnerChoice: TossChoice;
  loserOptions: TossChoice[];
  timestampIso: string;
}

export function performCoinToss(randomVal = Math.random()): 'A' | 'B' {
  return randomVal < 0.5 ? 'A' : 'B';
}

export function recordTossChoice(winner: 'A' | 'B', winnerChoice: TossChoice): CoinTossOutcome {
  const loser: 'A' | 'B' = winner === 'A' ? 'B' : 'A';
  const loserOptions: TossChoice[] =
    winnerChoice === 'serve' || winnerChoice === 'receive'
      ? ['side-near', 'side-far']
      : ['serve', 'receive'];

  return {
    winner,
    loser,
    winnerChoice,
    loserOptions,
    timestampIso: new Date().toISOString(),
  };
}
