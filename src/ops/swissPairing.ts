export interface SwissPlayer {
  id: string;
  name: string;
  wins: number;
  opponentsPlayed: string[];
}

export interface SwissPair {
  playerA: SwissPlayer;
  playerB: SwissPlayer;
}

export function generateSwissPairings(players: SwissPlayer[]): {
  pairs: SwissPair[];
  byePlayer: SwissPlayer | null;
} {
  const pool = [...players].sort((a, b) => b.wins - a.wins || a.id.localeCompare(b.id));
  const used = new Set<string>();
  const pairs: SwissPair[] = [];

  for (let i = 0; i < pool.length; i++) {
    const p1 = pool[i];
    if (used.has(p1.id)) continue;

    // Prefer opponent not yet played with closest win count
    let chosenIdx = -1;
    for (let j = i + 1; j < pool.length; j++) {
      const p2 = pool[j];
      if (!used.has(p2.id) && !p1.opponentsPlayed.includes(p2.id)) {
        chosenIdx = j;
        break;
      }
    }
    if (chosenIdx === -1) {
      for (let j = i + 1; j < pool.length; j++) {
        if (!used.has(pool[j].id)) {
          chosenIdx = j;
          break;
        }
      }
    }

    if (chosenIdx !== -1) {
      const p2 = pool[chosenIdx];
      used.add(p1.id);
      used.add(p2.id);
      pairs.push({ playerA: p1, playerB: p2 });
    }
  }

  const byePlayer = pool.find((p) => !used.has(p.id)) ?? null;
  return { pairs, byePlayer };
}
