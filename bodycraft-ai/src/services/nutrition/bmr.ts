export type Sex = 'male' | 'female';

export function calculateBmrMifflinStJeor(
  sex: Sex,
  weightKg: number,
  heightCm: number,
  ageYears: number
): number {
  const s = sex === 'male' ? 5 : -161;
  return Math.round(10 * weightKg + 6.25 * heightCm - 5 * ageYears + s);
}

export function estimateTdee(bmr: number, activityFactor: number = 1.5): number {
  return Math.round(bmr * activityFactor);
}

