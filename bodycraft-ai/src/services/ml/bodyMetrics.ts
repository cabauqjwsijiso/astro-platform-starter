export interface BodyMetricsEstimate {
  muscleMassPercent: number;
  bodyFatDistribution: Record<string, number>;
  weaknessPoints: string[];
  asymmetries: string[];
}

export function estimateBodyMetricsFromPose(): BodyMetricsEstimate {
  return {
    muscleMassPercent: 40,
    bodyFatDistribution: { torso: 20, legs: 15, arms: 12 },
    weaknessPoints: ['deltoidi posteriori'],
    asymmetries: ['avambraccio dx'],
  };
}

