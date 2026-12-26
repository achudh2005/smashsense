export interface OpponentPairMember {
  name: string;
  errorRatePercent: number;
  defenseReturnPercent: number;
}

export function findWeakLinkTarget(a: OpponentPairMember, b: OpponentPairMember): {
  target: string;
  vulnerabilityGap: number;
} {
  const vulnA = a.errorRatePercent + (100 - a.defenseReturnPercent);
  const vulnB = b.errorRatePercent + (100 - b.defenseReturnPercent);
  return vulnA >= vulnB
    ? { target: a.name, vulnerabilityGap: Math.round((vulnA - vulnB) * 10) / 10 }
    : { target: b.name, vulnerabilityGap: Math.round((vulnB - vulnA) * 10) / 10 };
}
