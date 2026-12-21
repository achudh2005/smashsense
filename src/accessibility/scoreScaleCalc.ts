export function calculateScoreFontSizePx(viewingDistanceMeters: number): {
  fontSizePx: number;
  recommendedLineHeight: number;
} {
  const dist = Math.max(1, Math.min(30, viewingDistanceMeters));
  // Rule-of-thumb legibility scaling for sports scoreboards
  const fontSizePx = Math.round(Math.max(48, Math.min(320, dist * 16)));
  return {
    fontSizePx,
    recommendedLineHeight: 1.0,
  };
}
