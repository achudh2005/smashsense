export interface SeededMatchSlot {
  slotIndex: number;
  seedA: number;
  seedB: number;
  playerA: string;
  playerB: string;
}

/**
 * Generates standard mirror/power-of-2 bracket order (1 vs N, 2 vs N-1, ...),
 * inserting BYE entries automatically when participant count is not a power of 2.
 */
export function generateSeededBracketOrder(rankedPlayers: string[]): SeededMatchSlot[] {
  const clean = rankedPlayers.map((p) => p.trim()).filter(Boolean);
  if (clean.length < 2) return [];

  let size = 1;
  while (size < clean.length) size *= 2;

  const padded = [...clean];
  while (padded.length < size) padded.push('BYE');

  const slots: SeededMatchSlot[] = [];
  for (let i = 0; i < size / 2; i++) {
    slots.push({
      slotIndex: i,
      seedA: i + 1,
      seedB: size - i,
      playerA: padded[i],
      playerB: padded[size - 1 - i],
    });
  }
  return slots;
}
