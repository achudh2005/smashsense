export type PlayerArchetype = 'attacker' | 'retriever' | 'net-player' | 'tall-counter';

export interface GamePlan {
  archetype: PlayerArchetype;
  pace: 'fast' | 'controlled' | 'varied';
  primaryPattern: string;
  avoid: string;
}

const PLANS: Record<PlayerArchetype, Omit<GamePlan, 'archetype'>> = {
  attacker: {
    pace: 'controlled',
    primaryPattern: 'Use low flat pushes, tight net tumbles, and deep lifts to tire jump-smash legs.',
    avoid: 'Short, floating mid-court lifts.',
  },
  retriever: {
    pace: 'varied',
    primaryPattern: 'Deceptive hold-and-flick shots, steep angled drops, and body smashes.',
    avoid: 'Predictable straight clear-drop rhythm.',
  },
  'net-player': {
    pace: 'fast',
    primaryPattern: 'Flick serves, punch clears past their overhead, and fast drive exchanges.',
    avoid: 'Lazy soft net replies inside the service box.',
  },
  'tall-counter': {
    pace: 'varied',
    primaryPattern: 'Target body/hip zone and low fast front-court corners to force bending.',
    avoid: 'Slow loopy cross-court clears within wide wingspan.',
  },
};

export function generateGamePlan(archetype: PlayerArchetype): GamePlan {
  return { archetype, ...PLANS[archetype] };
}
