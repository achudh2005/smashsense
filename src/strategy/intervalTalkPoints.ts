export interface IntervalTalkInput {
  scoreSelf: number;
  scoreOpp: number;
  unforcedErrors: number;
  winners: number;
  opponentWeakSide?: 'backhand' | 'forehand' | 'front';
}

export function generateIntervalTalkPoints(input: IntervalTalkInput): string[] {
  const diff = input.scoreSelf - input.scoreOpp;
  const bullets: string[] = [];

  if (diff >= 3) {
    bullets.push(`Stay disciplined with a +${diff} lead—keep rallies safe and make them earn points.`);
  } else if (diff <= -3) {
    bullets.push(`Down ${Math.abs(diff)} points: reset tempo, play high-percentage clears, and shorten risk.`);
  } else {
    bullets.push('Tight match—commit decisively to your first three shots after every serve.');
  }

  if (input.unforcedErrors > input.winners) {
    bullets.push(`Cut free points (${input.unforcedErrors} UE vs ${input.winners} winners): aim 0.3 m inside lines.`);
  } else {
    bullets.push(`Positive aggression (${input.winners} winners vs ${input.unforcedErrors} UE)—keep attacking mid-court balls.`);
  }

  if (input.opponentWeakSide) {
    bullets.push(`Direct 60%+ of pressure shots toward opponent’s ${input.opponentWeakSide} zone.`);
  } else {
    bullets.push('Take 3 deep breaths before serving and hydrate before resuming.');
  }

  return bullets;
}
