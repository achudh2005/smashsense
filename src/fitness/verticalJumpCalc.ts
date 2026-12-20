export interface JumpEstimateResult {
  jumpHeightCm: number;
  jumpHeightInches: number;
  peakPowerWatts: number;
  tier: 'developing' | 'club' | 'competitive' | 'elite';
}

const GRAVITY = 9.81;

/**
 * Estimates vertical jump height from flight time (seconds) and peak leg power
 * using the Sayers equation.
 */
export function estimateJumpFromFlightTime(flightTimeSec: number, bodyWeightKg: number): JumpEstimateResult {
  const t = Math.max(0, flightTimeSec);
  const heightMeters = (GRAVITY * t * t) / 8;
  const jumpHeightCm = Math.round(heightMeters * 1000) / 10;
  return buildJumpResult(jumpHeightCm, bodyWeightKg);
}

/**
 * Estimates vertical jump height from standing reach vs smash contact reach (cm).
 */
export function estimateJumpFromReach(
  standingReachCm: number,
  maxJumpReachCm: number,
  bodyWeightKg: number
): JumpEstimateResult {
  const jumpHeightCm = Math.max(0, Math.round((maxJumpReachCm - standingReachCm) * 10) / 10);
  return buildJumpResult(jumpHeightCm, bodyWeightKg);
}

function buildJumpResult(jumpHeightCm: number, bodyWeightKg: number): JumpEstimateResult {
  // Sayers peak power formula: 60.7 * jumpHeight(cm) + 45.3 * bodyMass(kg) - 2055
  const peakPowerWatts = Math.max(0, Math.round(60.7 * jumpHeightCm + 45.3 * Math.max(30, bodyWeightKg) - 2055));
  const jumpHeightInches = Math.round((jumpHeightCm / 2.54) * 10) / 10;

  let tier: JumpEstimateResult['tier'];
  if (jumpHeightCm >= 68) tier = 'elite';
  else if (jumpHeightCm >= 52) tier = 'competitive';
  else if (jumpHeightCm >= 38) tier = 'club';
  else tier = 'developing';

  return { jumpHeightCm, jumpHeightInches, peakPowerWatts, tier };
}
