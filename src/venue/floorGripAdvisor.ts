export interface FloorGripResult {
  tractionScore: number; // 0-100
  status: 'optimal' | 'caution' | 'slippery';
  action: string;
}

export function assessFloorGrip(dustLevel: 'low' | 'medium' | 'high', slipIncidents: number): FloorGripResult {
  const dustPenalty = dustLevel === 'high' ? 40 : dustLevel === 'medium' ? 18 : 0;
  const slipPenalty = Math.max(0, slipIncidents) * 15;
  const tractionScore = Math.max(0, Math.min(100, 100 - dustPenalty - slipPenalty));

  if (tractionScore >= 75) {
    return { tractionScore, status: 'optimal', action: 'Court grip is strong for explosive lunges.' };
  }
  if (tractionScore >= 45) {
    return { tractionScore, status: 'caution', action: 'Damp-mop floor and wipe shoe soles before continuing.' };
  }
  return { tractionScore, status: 'slippery', action: 'Pause play immediately and clean the mat to prevent ankle/groin slips.' };
}
