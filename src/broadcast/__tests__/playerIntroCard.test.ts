import { describe, it, expect } from 'vitest';
import { buildHeadToHeadIntroCard } from '../playerIntroCard';

describe('playerIntroCard', () => {
  it('summarizes favorite, Elo gap, and smash speed edge', () => {
    const card = buildHeadToHeadIntroCard(
      { name: 'Ravi', winRatePercent: 68, topSmashKmh: 290, elo: 1620 },
      { name: 'Arjun', winRatePercent: 62, topSmashKmh: 270, elo: 1550 }
    );
    expect(card.favorite).toBe('Ravi');
    expect(card.eloGap).toBe(70);
    expect(card.smashEdge).toBe('Ravi (+20 km/h)');
  });
});
