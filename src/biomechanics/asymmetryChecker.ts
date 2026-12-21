export interface AsymmetryResult {
  asymmetryPercent: number;
  strongerSide: 'left' | 'right' | 'balanced';
  flagged: boolean; // > 10% clinical asymmetry threshold
  advice: string;
}

export function checkSideAsymmetry(leftValue: number, rightValue: number): AsymmetryResult {
  const maxVal = Math.max(Math.abs(leftValue), Math.abs(rightValue));
  if (maxVal === 0) {
    return { asymmetryPercent: 0, strongerSide: 'balanced', flagged: false, advice: 'No asymmetry detected.' };
  }

  const diff = Math.abs(leftValue - rightValue);
  const asymmetryPercent = Math.round((diff / maxVal) * 1000) / 10;
  const strongerSide: AsymmetryResult['strongerSide'] =
    asymmetryPercent < 3 ? 'balanced' : leftValue > rightValue ? 'left' : 'right';
  const flagged = asymmetryPercent > 10;

  return {
    asymmetryPercent,
    strongerSide,
    flagged,
    advice: flagged
      ? `Notable ${asymmetryPercent}% imbalance favoring ${strongerSide} side—add unilateral strength work.`
      : 'Side-to-side balance is within healthy athletic range.',
  };
}
