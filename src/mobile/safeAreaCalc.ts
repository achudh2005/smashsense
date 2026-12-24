export interface SafeAreaPadding {
  topPx: number;
  bottomPx: number;
  leftPx: number;
  rightPx: number;
}

export function computeSafeHudPadding(insets: SafeAreaPadding, baseMarginPx = 12): SafeAreaPadding {
  return {
    topPx: Math.max(baseMarginPx, insets.topPx + baseMarginPx),
    bottomPx: Math.max(baseMarginPx, insets.bottomPx + baseMarginPx),
    leftPx: Math.max(baseMarginPx, insets.leftPx + baseMarginPx),
    rightPx: Math.max(baseMarginPx, insets.rightPx + baseMarginPx),
  };
}
