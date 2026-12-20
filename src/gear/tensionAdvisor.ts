export type SkillTier = 'beginner' | 'intermediate' | 'advanced' | 'pro';
export type PlayStyle = 'power' | 'control' | 'all-around' | 'defensive';

export interface TensionAdvisorInput {
  skill: SkillTier;
  style: PlayStyle;
  armInjuryHistory?: boolean;
  shuttleType?: 'feather' | 'nylon';
}

export interface TensionRecommendation {
  mainLbs: number;
  crossLbs: number;
  rangeLbs: [number, number];
  mainKg: number;
  crossKg: number;
  rationale: string;
}

const BASE_TENSION: Record<SkillTier, number> = {
  beginner: 21,
  intermediate: 24,
  advanced: 27,
  pro: 30,
};

const STYLE_DELTA: Record<PlayStyle, number> = {
  power: -1,
  control: 1,
  'all-around': 0,
  defensive: -0.5,
};

export function recommendStringTension(input: TensionAdvisorInput): TensionRecommendation {
  let base = BASE_TENSION[input.skill] + STYLE_DELTA[input.style];
  if (input.armInjuryHistory) base -= 2;
  if (input.shuttleType === 'nylon') base -= 1.5;

  const mainLbs = Math.max(18, Math.min(34, Math.round(base)));
  const crossLbs = input.skill === 'advanced' || input.skill === 'pro' ? mainLbs + 2 : mainLbs + 1;
  const toKg = (lbs: number) => Math.round(lbs * 0.453592 * 10) / 10;

  return {
    mainLbs,
    crossLbs,
    rangeLbs: [Math.max(18, mainLbs - 1), Math.min(35, mainLbs + 1)],
    mainKg: toKg(mainLbs),
    crossKg: toKg(crossLbs),
    rationale: input.armInjuryHistory
      ? 'Lowered tension by 2 lbs to reduce shock transmission to elbow/shoulder.'
      : `Calibrated for ${input.skill} ${input.style} play${input.shuttleType === 'nylon' ? ' with nylon shuttles' : ''}.`,
  };
}
