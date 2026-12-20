export type StressArea = 'calves' | 'quads' | 'hips' | 'shoulders' | 'forearms' | 'back';

export interface StretchItem {
  area: StressArea;
  name: string;
  holdSec: number;
  bothSides: boolean;
  cue: string;
}

const STRETCH_LIBRARY: Record<StressArea, StretchItem> = {
  calves: { area: 'calves', name: 'Wall Gastroc & Soleus Stretch', holdSec: 30, bothSides: true, cue: 'Keep back heel pressed down.' },
  quads: { area: 'quads', name: 'Standing Quad Pull', holdSec: 30, bothSides: true, cue: 'Tuck pelvis slightly to avoid arching lower back.' },
  hips: { area: 'hips', name: 'Kneeling Hip Flexor Stretch', holdSec: 35, bothSides: true, cue: 'Squeeze glute of rear leg gently.' },
  shoulders: { area: 'shoulders', name: 'Cross-Body Posterior Shoulder Stretch', holdSec: 30, bothSides: true, cue: 'Keep shoulder blade relaxed and low.' },
  forearms: { area: 'forearms', name: 'Wrist Flexor & Extensor Stretch', holdSec: 25, bothSides: true, cue: 'Gentle tension only, straight elbow.' },
  back: { area: 'back', name: 'Child’s Pose with Side Reach', holdSec: 40, bothSides: false, cue: 'Deep nasal breathing to lower heart rate.' },
};

export function buildCoolDownRoutine(focusAreas?: StressArea[]): {
  stretches: StretchItem[];
  estimatedMinutes: number;
} {
  const areas: StressArea[] =
    focusAreas && focusAreas.length > 0
      ? Array.from(new Set(focusAreas))
      : ['calves', 'quads', 'hips', 'shoulders', 'forearms', 'back'];

  const stretches = areas.map((area) => STRETCH_LIBRARY[area]);
  const totalSec = stretches.reduce((sum, s) => sum + s.holdSec * (s.bothSides ? 2 : 1), 0);

  return {
    stretches,
    estimatedMinutes: Math.max(1, Math.ceil(totalSec / 60)),
  };
}
