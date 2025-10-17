import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/auth/options';
import prisma from '@/lib/prisma';
import OnboardingForm from '@/components/auth/onboarding-form';
import type { ProfileInput } from '@/lib/validators/profile';

export default async function SettingsPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect('/sign-in');
  }

  const profile = await prisma.creatorProfile.findUnique({
    where: { userId: session.user.id },
    include: { user: true }
  });

  if (!profile) {
    redirect('/onboarding');
  }

  const collaborationPreferences =
    (profile.collaborationPreferences as ProfileInput['collaborationPreferences']) ?? {
      preferredFormats: [],
      monetization: 'flexible'
    };

  const growthGoals = (profile.growthGoals as ProfileInput['growthGoals']) ?? {
    focus: '',
    nextQuarter: ''
  };

  const fairnessPreferencesRaw = profile.fairnessPreferences as ProfileInput['fairnessPreferences'];
  const fairnessPreferences = {
    ...fairnessPreferencesRaw,
    fairnessFloor: fairnessPreferencesRaw?.fairnessFloor ?? profile.user?.fairnessScore ?? 0.5
  };

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
      <header className="mt-6">
        <h1 className="text-3xl font-semibold text-slate-100">Profile & fairness settings</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          Adjust the signals that influence GigFlow&apos;s fairness-aware matching engine.
        </p>
      </header>
      <div className="rounded-3xl border border-slate-900/70 bg-slate-950/80 p-8">
        <OnboardingForm
          defaultValues={{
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
            collaborationPreferences,
            growthGoals,
            fairnessPreferences,
            availability: profile.availability ?? {},
            successMetrics: profile.successMetrics ?? {}
          }}
        />
      </div>
    </div>
  );
}
