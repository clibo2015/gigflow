import type { CreatorProfile, User } from '@prisma/client';

export interface CandidateWithProfile extends User {
  profile: CreatorProfile;
}

export interface MatchFeatureVector {
  audienceCompatibility: number;
  nicheAlignment: number;
  growthGoalFit: number;
  collaborationPreferenceFit: number;
  fairnessGuardrail: number;
  asymmetryBenefit: number;
  diversityAmplifier: number;
}

export interface MatchComputationResult {
  candidateId: string;
  candidateName?: string | null;
  candidateHandle?: string | null;
  primaryNiche: string;
  audienceSize: number;
  compositeScore: number;
  fairnessScore: number;
  asymmetryBenefit: number;
  diversityAmplifier: number;
  breakdown: MatchFeatureVector;
  recommendedActions: string[];
}
