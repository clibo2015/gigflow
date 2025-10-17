import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/auth/options';
import prisma from '@/lib/prisma';
import OnboardingForm from '@/components/auth/onboarding-form';
import type { ProfileInput } from '@/lib/validators/profile';

export default async function OnboardingPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect('/sign-in');
  }

  const profile = await prisma.creatorProfile.findUnique({
    where: { userId: session.user.id },
    include: { user: true }
  });

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col justify-center px-6 py-16">
      <h1 className="text-3xl font-semibold text-slate-100">Fine-tune your collaboration DNA</h1>
      <p className="mt-2 max-w-2xl text-sm text-slate-300">
        We craft equitable matches by blending niche expertise, fairness guardrails, and growth intent. Share your preferences so the AI can scout your ideal partners.
      </p>
      <div className="mt-10 rounded-3xl border border-slate-900/70 bg-slate-950/80 p-8">
        <OnboardingForm
          defaultValues={profile ? {
            bio: profile.bio ?? '',
            primaryNiche: profile.primaryNiche,
            secondaryNiches: profile.secondaryNiches,
            audienceSize: profile.audienceSize,
            growthStage: profile.growthStage,
            asymmetryTolerance: profile.asymmetryTolerance,
            diversityPreference: profile.diversityPreference,
            mentorSeeking: profile.mentorSeeking,
            monetizationFocus: profile.monetizationFocus,
            contentFormats: profile.contentFormats,
            collaborationPreferences:
              (profile.collaborationPreferences as ProfileInput['collaborationPreferences']) ?? {
                preferredFormats: [],
                monetization: 'flexible'
              },
            growthGoals: (profile.growthGoals as ProfileInput['growthGoals']) ?? {
              focus: '',
              nextQuarter: ''
            },
            fairnessPreferences: (profile.fairnessPreferences as ProfileInput['fairnessPreferences']) ?? {
              fairnessFloor: profile.user?.fairnessScore ?? 0.5
            },
            availability: profile.availability ?? {},
            successMetrics: profile.successMetrics ?? {}
          } : undefined}
        />
      </div>
    </div>
  );
}
