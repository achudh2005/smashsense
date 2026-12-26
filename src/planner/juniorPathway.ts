export type JuniorAgeGroup = 'U11' | 'U13' | 'U15' | 'U17' | 'U19';

export function getJuniorPathway(group: JuniorAgeGroup): {
  recommendedSessionMin: number;
  maxSessionsPerWeek: number;
  primaryFocus: string;
} {
  switch (group) {
    case 'U11':
      return { recommendedSessionMin: 60, maxSessionsPerWeek: 3, primaryFocus: 'Coordination, grip fundamentals & fun rallies' };
    case 'U13':
      return { recommendedSessionMin: 75, maxSessionsPerWeek: 4, primaryFocus: 'Basic footwork patterns & clean overhead technique' };
    case 'U15':
      return { recommendedSessionMin: 90, maxSessionsPerWeek: 5, primaryFocus: 'Shot consistency, speed agility & tactical awareness' };
    case 'U17':
      return { recommendedSessionMin: 105, maxSessionsPerWeek: 6, primaryFocus: 'Explosive power, multi-shuttle endurance & tournament prep' };
    case 'U19':
      return { recommendedSessionMin: 120, maxSessionsPerWeek: 6, primaryFocus: 'Senior-level pace, mental resilience & video analysis' };
  }
}
