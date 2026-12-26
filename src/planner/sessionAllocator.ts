export function allocateSessionMinutes(totalMinutes: number): {
  warmUp: number;
  drills: number;
  matchPlay: number;
  coolDown: number;
} {
  const total = Math.max(30, Math.round(totalMinutes));
  const warmUp = Math.max(5, Math.round(total * 0.14));
  const coolDown = Math.max(5, Math.round(total * 0.1));
  const drills = Math.round(total * 0.42);
  const matchPlay = Math.max(5, total - warmUp - coolDown - drills);
  return { warmUp, drills, matchPlay, coolDown };
}
