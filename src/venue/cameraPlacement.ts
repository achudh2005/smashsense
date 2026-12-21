export interface CameraPlacementResult {
  minDistanceBehindBaselineMeters: number;
  recommendedHeightMeters: number;
  coversDoublesWidth: boolean;
}

/**
 * Estimates minimum distance behind the baseline so a camera with horizontal FOV
 * captures the full 6.1m doubles width of the near baseline.
 */
export function calculateCameraPlacement(horizontalFovDeg: number, availableBackSpaceMeters?: number): CameraPlacementResult {
  const fov = Math.max(40, Math.min(130, horizontalFovDeg));
  const halfWidth = 6.1 / 2;
  const minDist = halfWidth / Math.tan(((fov / 2) * Math.PI) / 180);
  const rounded = Math.round(minDist * 100) / 100;

  return {
    minDistanceBehindBaselineMeters: rounded,
    recommendedHeightMeters: 2.2,
    coversDoublesWidth: availableBackSpaceMeters === undefined ? true : availableBackSpaceMeters >= rounded,
  };
}
