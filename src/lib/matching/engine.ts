import type { CreatorProfile, User } from '@prisma/client';
import prisma from '@/lib/prisma';
import {
  computeDiversityAmplifier,
  computeFairnessGuardrail,
  fairnessAdjustedScore
} from '@/lib/matching/fairness';
import type { MatchComputationResult, MatchFeatureVector } from '@/lib/matching/types';

const MATCH_WEIGHTS: Record<keyof MatchFeatureVector, number> = {
  audienceCompatibility: 0.18,
  nicheAlignment: 0.22,
  growthGoalFit: 0.18,
  collaborationPreferenceFit: 0.16,
  fairnessGuardrail: 0.14,
  asymmetryBenefit: 0.07,
  diversityAmplifier: 0.05
};

const MAX_AUDIENCE = 2_000_000;

function safeJson<T>(value: unknown, fallback: T): T {
  if (!value) {
    return fallback;
  }

  if (typeof value === 'object') {
    return value as T;
  }

  try {
    return JSON.parse(String(value)) as T;
  } catch (error) {
    return fallback;
  }
}

function computeAudienceCompatibility(primary: CreatorProfile, candidate: CreatorProfile) {
  const delta = Math.abs(primary.audienceSize - candidate.audienceSize);
  const normalized = 1 - Math.min(delta / MAX_AUDIENCE, 1);
  const asymmetryPreference = primary.asymmetryTolerance ?? 0.3;
  const asymmetryBenefit = Math.max(0, (candidate.audienceSize - primary.audienceSize) / MAX_AUDIENCE);

  const compatibility = normalized * (1 - asymmetryPreference / 2) + asymmetryBenefit * asymmetryPreference;
  return { audienceCompatibility: compatibility, asymmetryBenefit: asymmetryBenefit * 0.8 };
}

function computeNicheAlignment(primary: CreatorProfile, candidate: CreatorProfile) {
  const primaryNiches = new Set([primary.primaryNiche, ...primary.secondaryNiches]);
  const candidateNiches = new Set([candidate.primaryNiche, ...candidate.secondaryNiches]);
  const intersection = [...primaryNiches].filter((niche) => candidateNiches.has(niche));
  const union = new Set([...primaryNiches, ...candidateNiches]);
  const nicheAlignment = intersection.length / union.size;

  return { nicheAlignment };
}

function computeGrowthGoalFit(primary: CreatorProfile, candidate: CreatorProfile) {
  const primaryGoals = safeJson<Record<string, unknown>>(primary.growthGoals, {});
  const candidateGoals = safeJson<Record<string, unknown>>(candidate.growthGoals, {});

  const sharedFocus = primaryGoals?.focus && candidateGoals?.focus && primaryGoals.focus === candidateGoals.focus;
  const goalFit = sharedFocus ? 1 : 0.5;

  return { growthGoalFit: goalFit };
}

function computeCollaborationPreferenceFit(primary: CreatorProfile, candidate: CreatorProfile) {
  const primaryPreferences = safeJson<Record<string, unknown>>(primary.collaborationPreferences, {});
  const candidatePreferences = safeJson<Record<string, unknown>>(candidate.collaborationPreferences, {});

  const primaryFormats = new Set<string>((primaryPreferences.preferredFormats as string[]) ?? []);
  const candidateFormats = new Set<string>((candidatePreferences.preferredFormats as string[]) ?? []);

  const intersection = [...primaryFormats].filter((format) => candidateFormats.has(format));
  const union = new Set([...primaryFormats, ...candidateFormats]);
  const monetizationPrimary = (primaryPreferences.monetization as string | undefined) ?? 'flexible';
  const monetizationCandidate = (candidatePreferences.monetization as string | undefined) ?? 'flexible';

  const formatCompatibility = union.size === 0 ? 0.5 : intersection.length / union.size;
  const monetizationCompatibility = monetizationPrimary === monetizationCandidate ? 1 : 0.6;

  return { collaborationPreferenceFit: (formatCompatibility + monetizationCompatibility) / 2 };
}

function computeFeatureVector(
  primaryProfile: CreatorProfile & { user: User },
  candidateProfile: CreatorProfile & { user: User }
): { vector: MatchFeatureVector; asymmetryBenefit: number; diversityAmplifier: number } {
  const { audienceCompatibility, asymmetryBenefit } = computeAudienceCompatibility(primaryProfile, candidateProfile);
  const { nicheAlignment } = computeNicheAlignment(primaryProfile, candidateProfile);
  const { growthGoalFit } = computeGrowthGoalFit(primaryProfile, candidateProfile);
  const { collaborationPreferenceFit } = computeCollaborationPreferenceFit(primaryProfile, candidateProfile);
  const guardrail = computeFairnessGuardrail({ primaryProfile, candidateProfile });
  const diversityAmplifier = computeDiversityAmplifier({ primaryProfile, candidateProfile });

  const vector: MatchFeatureVector = {
    audienceCompatibility,
    nicheAlignment,
    growthGoalFit,
    collaborationPreferenceFit,
    fairnessGuardrail: guardrail,
    asymmetryBenefit,
    diversityAmplifier
  };

  return { vector, asymmetryBenefit, diversityAmplifier };
}

function computeCompositeScore(vector: MatchFeatureVector) {
  return Object.entries(vector).reduce((total, [key, value]) => {
    const weight = MATCH_WEIGHTS[key as keyof MatchFeatureVector] ?? 0;
    return total + value * weight;
  }, 0);
}

function translateRecommendations(vector: MatchFeatureVector) {
  const actions: string[] = [];

  if (vector.fairnessGuardrail > 0.85) {
    actions.push('Highlight fairness lead to reassure both parties.');
  }

  if (vector.asymmetryBenefit > 0.35) {
    actions.push('Structure mentorship or resource-sharing commitments.');
  }

  if (vector.collaborationPreferenceFit < 0.6) {
    actions.push('Align on collaboration formats before finalizing terms.');
  }

  if (vector.diversityAmplifier > 0.4) {
    actions.push('Emphasize diverse perspective amplification in pitch.');
  }

  if (actions.length === 0) {
    actions.push('Proceed with negotiation using standard fairness checkpoints.');
  }

  return actions;
}

async function upsertFairnessSnapshot(profileId: string, matchId: string | null, fairnessScore: number, telemetry: Record<string, unknown>) {
  await prisma.fairnessMetric.create({
    data: {
      profileId,
      matchId,
      score: fairnessScore,
      diversityScore: telemetry.diversityAmplifier as number,
      biasRisk: telemetry.biasRisk as number,
      telemetry
    }
  });
}

export async function computeMatchesForUser(userId: string): Promise<MatchComputationResult[]> {
  const primaryProfile = await prisma.creatorProfile.findUnique({
    where: { userId },
    include: { user: true }
  });

  if (!primaryProfile) {
    return [];
  }

  const candidateProfiles = await prisma.creatorProfile.findMany({
    where: { userId: { not: userId } },
    include: { user: true }
  });

  const results: MatchComputationResult[] = [];

  for (const candidate of candidateProfiles) {
    const { vector, asymmetryBenefit, diversityAmplifier } = computeFeatureVector(primaryProfile, candidate);
    const compositeScore = computeCompositeScore(vector);
    const fairnessScore = fairnessAdjustedScore(compositeScore, vector.fairnessGuardrail, diversityAmplifier);
    const recommendedActions = translateRecommendations(vector);

    results.push({
      candidateId: candidate.userId,
      candidateName: candidate.user.name,
      candidateHandle: candidate.handle,
      primaryNiche: candidate.primaryNiche,
      audienceSize: candidate.audienceSize,
      compositeScore,
      fairnessScore,
      asymmetryBenefit,
      diversityAmplifier,
      breakdown: vector,
      recommendedActions
    });

    await upsertFairnessSnapshot(primaryProfile.id, null, fairnessScore, {
      diversityAmplifier,
      biasRisk: 1 - vector.fairnessGuardrail,
      candidateId: candidate.userId
    });
  }

  results.sort((a, b) => b.fairnessScore - a.fairnessScore || b.compositeScore - a.compositeScore);
  return results.slice(0, 20);
}
