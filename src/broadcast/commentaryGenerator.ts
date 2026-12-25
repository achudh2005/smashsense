export type CommentaryEvent = 'smash-winner' | 'net-kill' | 'drop-winner' | 'unforced-error' | 'game-point';

export function generateCommentaryLine(event: CommentaryEvent, playerName: string, speedKmh?: number): string {
  switch (event) {
    case 'smash-winner':
      return speedKmh
        ? `${playerName} unleashes a thunderous ${Math.round(speedKmh)} km/h smash winner!`
        : `${playerName} drills an unstoppable smash down the line!`;
    case 'net-kill':
      return `Lightning reflexes from ${playerName} with a crisp net kill.`;
    case 'drop-winner':
      return `Delicate touch by ${playerName} — the disguised drop dies right past the tape.`;
    case 'unforced-error':
      return `Rare miss from ${playerName}, handing over a cheap point.`;
    case 'game-point':
      return `Huge moment here — ${playerName} is serving for the game!`;
  }
}
