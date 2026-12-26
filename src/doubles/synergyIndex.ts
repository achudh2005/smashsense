export type DoublesRole = 'rear-power' | 'net-creator' | 'all-court' | 'defender';

export function rateDoublesSynergy(roleA: DoublesRole, roleB: DoublesRole): {
  score: number;
  label: 'elite-fit' | 'strong-fit' | 'balanced' | 'overlap';
} {
  if (
    (roleA === 'rear-power' && roleB === 'net-creator') ||
    (roleA === 'net-creator' && roleB === 'rear-power')
  ) {
    return { score: 95, label: 'elite-fit' };
  }
  if (
    (roleA === 'rear-power' && roleB === 'defender') ||
    (roleA === 'defender' && roleB === 'rear-power')
  ) {
    return { score: 84, label: 'strong-fit' };
  }
  if (roleA === roleB && (roleA === 'rear-power' || roleA === 'net-creator')) {
    return { score: 58, label: 'overlap' };
  }
  return { score: 74, label: 'balanced' };
}
