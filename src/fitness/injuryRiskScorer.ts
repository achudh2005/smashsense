export interface InjuryRiskInput {
  sessionsPerWeek: number;
  jumpSmashesPerSession: number;
  warmUpCompliancePercent: number; // 0-100
  previousInjuryAreas?: Array<'shoulder' | 'knee' | 'ankle' | 'wrist' | 'lower-back'>;
  shoeWearPercent?: number;
}

export interface InjuryRiskAssessment {
  overallScore: number; // 0 (low) to 100 (very high)
  riskLevel: 'low' | 'moderate' | 'elevated' | 'high';
  focusAreas: string[];
  recommendations: string[];
}

export function assessInjuryRisk(input: InjuryRiskInput): InjuryRiskAssessment {
  let score = 0;
  const recommendations: string[] = [];

  if (input.sessionsPerWeek >= 6) {
    score += 25;
    recommendations.push('Schedule at least 1–2 complete rest days per week.');
  } else if (input.sessionsPerWeek >= 4) {
    score += 12;
  }

  if (input.jumpSmashesPerSession >= 40) {
    score += 22;
    recommendations.push('Limit high-volume jump smashes and reinforce eccentric calf/quad strength.');
  } else if (input.jumpSmashesPerSession >= 20) {
    score += 10;
  }

  const missedWarmUp = Math.max(0, 100 - Math.min(100, input.warmUpCompliancePercent));
  score += Math.round(missedWarmUp * 0.28);
  if (input.warmUpCompliancePercent < 70) {
    recommendations.push('Complete a 10-minute dynamic warm-up before every match.');
  }

  const prevAreas = input.previousInjuryAreas ?? [];
  score += Math.min(20, prevAreas.length * 8);

  if ((input.shoeWearPercent ?? 0) >= 80) {
    score += 12;
    recommendations.push('Worn court shoes raise knee/Achilles stress—consider replacing them.');
  }

  const overallScore = Math.min(100, score);
  let riskLevel: InjuryRiskAssessment['riskLevel'];
  if (overallScore < 25) riskLevel = 'low';
  else if (overallScore < 50) riskLevel = 'moderate';
  else if (overallScore < 75) riskLevel = 'elevated';
  else riskLevel = 'high';

  return {
    overallScore,
    riskLevel,
    focusAreas: prevAreas.length > 0 ? prevAreas : ['shoulder', 'knee', 'ankle'],
    recommendations,
  };
}
