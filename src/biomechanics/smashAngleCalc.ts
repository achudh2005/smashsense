export interface SmashAngleInput {
  contactHeightMeters: number;
  distanceFromNetMeters: number;
  targetLandingFromNetMeters: number;
  netHeightMeters?: number;
}

export interface SmashAngleResult {
  steepnessAngleDeg: number;
  heightAtNetMeters: number;
  netClearanceCm: number;
  clearsNet: boolean;
}

export function calculateSmashAngle(input: SmashAngleInput): SmashAngleResult {
  const netH = input.netHeightMeters ?? 1.524;
  const contactH = Math.max(0.5, input.contactHeightMeters);
  const dContact = Math.max(0.1, input.distanceFromNetMeters);
  const dLanding = Math.max(0.1, input.targetLandingFromNetMeters);
  const totalHorizontal = dContact + dLanding;

  const angleRad = Math.atan2(contactH, totalHorizontal);
  const steepnessAngleDeg = Math.round((angleRad * 180) / Math.PI * 10) / 10;

  // Linear straight-line approximation to net
  const heightAtNetMeters = Math.round(contactH * (dLanding / totalHorizontal) * 1000) / 1000;
  const netClearanceCm = Math.round((heightAtNetMeters - netH) * 1000) / 10;

  return {
    steepnessAngleDeg,
    heightAtNetMeters,
    netClearanceCm,
    clearsNet: netClearanceCm > 0,
  };
}
