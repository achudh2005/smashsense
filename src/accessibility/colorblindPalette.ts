export type VisionProfile = 'standard' | 'deuteranopia' | 'protanopia' | 'tritanopia';

export interface TeamColorPair {
  teamA: string;
  teamB: string;
  inColor: string;
  outColor: string;
}

const PALETTES: Record<VisionProfile, TeamColorPair> = {
  standard: { teamA: '#007AFF', teamB: '#FF9500', inColor: '#34C759', outColor: '#FF3B30' },
  deuteranopia: { teamA: '#0072B2', teamB: '#E69F00', inColor: '#56B4E9', outColor: '#D55E00' },
  protanopia: { teamA: '#0072B2', teamB: '#F0E442', inColor: '#56B4E9', outColor: '#D55E00' },
  tritanopia: { teamA: '#009E73', teamB: '#CC79A7', inColor: '#0072B2', outColor: '#D55E00' },
};

export function getAccessibleTeamPalette(profile: VisionProfile): TeamColorPair {
  return PALETTES[profile];
}
