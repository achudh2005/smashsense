export type HapticEventType = 'point' | 'fault' | 'net-cord' | 'game-point' | 'timer-done';

export const HAPTIC_PATTERNS: Record<HapticEventType, number[]> = {
  point: [20],
  fault: [40, 30, 40],
  'net-cord': [15, 25, 15],
  'game-point': [30, 30, 60],
  'timer-done': [120, 60, 120, 60, 180],
};

export function getHapticPattern(event: HapticEventType): number[] {
  return [...HAPTIC_PATTERNS[event]];
}
