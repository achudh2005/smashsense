export interface ShuttleUsageInput {
  shuttlesUsed: number;
  tubePrice: number;
  shuttlesPerTube?: number;
  playersCount: number;
  currency?: string;
}

export interface ShuttleCostReport {
  costPerShuttle: number;
  totalSessionCost: number;
  costPerPlayer: number;
  tubesConsumed: number;
  currency: string;
}

export function calculateShuttleCost(input: ShuttleUsageInput): ShuttleCostReport {
  const perTube = Math.max(1, input.shuttlesPerTube ?? 12);
  const used = Math.max(0, input.shuttlesUsed);
  const players = Math.max(1, input.playersCount);
  const price = Math.max(0, input.tubePrice);

  const costPerShuttle = price / perTube;
  const totalSessionCost = costPerShuttle * used;
  const costPerPlayer = totalSessionCost / players;
  const tubesConsumed = used / perTube;

  const round2 = (n: number) => Math.round(n * 100) / 100;

  return {
    costPerShuttle: round2(costPerShuttle),
    totalSessionCost: round2(totalSessionCost),
    costPerPlayer: round2(costPerPlayer),
    tubesConsumed: round2(tubesConsumed),
    currency: input.currency ?? 'USD',
  };
}
