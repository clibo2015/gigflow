import type { CreatorProfile, User } from '@prisma/client';

interface FairnessContext {
  primaryProfile: CreatorProfile & { user: User };
  candidateProfile: CreatorProfile & { user: User };
}

function normalize(value: number, min: number, max: number) {
  if (max - min === 0) {
    return 0;
  }

  return Math.max(0, Math.min(1, (value - min) / (max - min)));
}

export function computeFairnessGuardrail({
  primaryProfile,
  candidateProfile
}: FairnessContext) {
  const audienceGap = candidateProfile.audienceSize - primaryProfile.audienceSize;
  const asymmetryTolerance = primaryProfile.asymmetryTolerance ?? 0.3;
  const mentorSeekingWeight = candidateProfile.mentorSeeking ? 0.12 : 0;

  const asymmetryNormalized = normalize(audienceGap, -250000, 250000);
  const fairnessFloor = Math.max(primaryProfile.user.fairnessScore ?? 0.5, 0.35);

  let guardrail = fairnessFloor;
  guardrail += (1 - asymmetryTolerance) * (1 - asymmetryNormalized) * 0.25;
  guardrail += mentorSeekingWeight;

  const fairnessCredits = primaryProfile.user.fairnessCredits ?? 0;
  guardrail += normalize(fairnessCredits, 0, 100) * 0.15;

  return Math.min(0.98, Math.max(0.35, guardrail));
}

export function computeDiversityAmplifier({
  primaryProfile,
  candidateProfile
}: FairnessContext) {
  const sharedNiches = candidateProfile.secondaryNiches.filter((niche) =>
    primaryProfile.secondaryNiches.includes(niche)
  );

  const diversityPreference = primaryProfile.diversityPreference ?? 0.4;
  const uniqueNiches = new Set([
    primaryProfile.primaryNiche,
    ...primaryProfile.secondaryNiches,
    candidateProfile.primaryNiche,
    ...candidateProfile.secondaryNiches
  ]);

  const diversitySpread = uniqueNiches.size >= 4 ? 1 : uniqueNiches.size / 4;
  const sharedPenalty = sharedNiches.length > 0 ? sharedNiches.length * 0.08 : 0;

  const amplifier = Math.max(0, diversitySpread * diversityPreference - sharedPenalty);
  return Math.min(1, amplifier);
}

export function fairnessAdjustedScore(baseScore: number, guardrail: number, diversityAmplifier: number) {
  const fairnessBoost = diversityAmplifier * 0.2 + guardrail * 0.3;
  const raw = baseScore * 0.7 + fairnessBoost;
  return Math.min(1, Math.max(0, raw));
}
