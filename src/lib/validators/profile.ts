import { z } from 'zod';

export const collaborationPreferenceSchema = z
  .object({
    preferredFormats: z.array(z.string().trim()).max(8).default([]),
    monetization: z.string().trim().default('flexible'),
    cadence: z.string().trim().optional(),
    communication: z.string().trim().optional()
  })
  .passthrough();

export const growthGoalsSchema = z
  .object({
    focus: z.string().trim().optional(),
    nextQuarter: z.string().trim().optional(),
    keyResults: z.array(z.string().trim()).max(5).optional()
  })
  .passthrough();

export const fairnessPreferenceSchema = z
  .object({
    fairnessFloor: z.number().min(0).max(1).optional(),
    biasEscalation: z.string().trim().optional(),
    mentorshipCommitment: z.boolean().optional()
  })
  .passthrough();

export const profileSchema = z.object({
  bio: z.string().max(420).optional().nullable(),
  primaryNiche: z.string().min(2).max(60),
  secondaryNiches: z.array(z.string().min(2).max(60)).max(6).default([]),
  audienceSize: z.number().min(0).max(5_000_000),
  growthStage: z.enum(['emerging', 'scaling', 'established', 'enterprise']).default('emerging'),
  asymmetryTolerance: z.number().min(0).max(1).default(0.3),
  diversityPreference: z.number().min(0).max(1).default(0.4),
  mentorSeeking: z.boolean().default(false),
  monetizationFocus: z.string().min(2).max(40).default('hybrid'),
  contentFormats: z.array(z.string().min(2).max(50)).max(12).default([]),
  collaborationPreferences: collaborationPreferenceSchema.optional(),
  growthGoals: growthGoalsSchema.optional(),
  fairnessPreferences: fairnessPreferenceSchema.optional(),
  availability: z.record(z.any()).optional(),
  successMetrics: z.record(z.any()).optional()
});

export type ProfileInput = z.infer<typeof profileSchema>;
