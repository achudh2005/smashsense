export interface IntervalTrigger {
  shouldTrigger: boolean;
  type: 'none' | 'mid-game-interval' | 'end-of-game' | 'deciding-game-switch';
  durationSec: number;
  changeEnds: boolean;
  message: string;
}

export function checkBwfInterval(
  gameNumber: 1 | 2 | 3,
  scoreA: number,
  scoreB: number,
  gameJustEnded: boolean
): IntervalTrigger {
  if (gameJustEnded) {
    return {
      shouldTrigger: true,
      type: 'end-of-game',
      durationSec: 120,
      changeEnds: true,
      message: 'Game complete. 120-second interval and change of ends.',
    };
  }

  const leading = Math.max(scoreA, scoreB);
  if (leading === 11 && Math.min(scoreA, scoreB) < 11) {
    const isDecider = gameNumber === 3;
    return {
      shouldTrigger: true,
      type: isDecider ? 'deciding-game-switch' : 'mid-game-interval',
      durationSec: 60,
      changeEnds: isDecider,
      message: isDecider
        ? '11 points in deciding Game 3: 60-second interval AND change of ends!'
        : '11 points reached: 60-second mid-game interval.',
    };
  }

  return {
    shouldTrigger: false,
    type: 'none',
    durationSec: 0,
    changeEnds: false,
    message: '',
  };
}
