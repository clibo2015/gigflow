import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  await prisma.monitoringLog.deleteMany();
  await prisma.biasReport.deleteMany();
  await prisma.collaborationAnalytics.deleteMany();
  await prisma.message.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.collaboration.deleteMany();
  await prisma.match.deleteMany();
  await prisma.fairnessMetric.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.account.deleteMany();
  await prisma.session.deleteMany();
  await prisma.creatorProfile.deleteMany();
  await prisma.user.deleteMany();

  const password = await bcrypt.hash('gigflow-demo', 10);

  const creatorSeed = [
    {
      name: 'Ava Sinclair',
      email: 'ava@gigflow.ai',
      fairnessScore: 0.72,
      reputationIndex: 0.81,
      profile: {
        handle: 'avasinclair',
        bio: 'Short-form tech storyteller focused on ethical AI.',
        primaryNiche: 'ethical-ai',
        secondaryNiches: ['productivity', 'workflow'],
        audienceSize: 82000,
        growthStage: 'scaling',
        asymmetryTolerance: 0.25,
        contentFormats: ['video', 'newsletter'],
        collaborationPreferences: {
          preferredFormats: ['podcast guest', 'co-produced series'],
          monetization: 'revenue-share'
        },
        growthGoals: {
          focus: 'community',
          nextQuarter: 'launch fairness-first workshop'
        }
      }
    },
    {
      name: 'Leo Park',
      email: 'leo@gigflow.ai',
      fairnessScore: 0.54,
      reputationIndex: 0.66,
      profile: {
        handle: 'leopark',
        bio: 'Gaming creator uplifting indie studios.',
        primaryNiche: 'gaming',
        secondaryNiches: ['indie', 'sound-design'],
        audienceSize: 42000,
        growthStage: 'emerging',
        asymmetryTolerance: 0.6,
        mentorSeeking: true,
        contentFormats: ['live-stream', 'video'],
        collaborationPreferences: {
          preferredFormats: ['co-stream', 'sponsored content'],
          monetization: 'flat-fee + bonus'
        },
        growthGoals: {
          focus: 'reach',
          nextQuarter: 'secure 3 mentorship collaborations'
        }
      }
    },
    {
      name: 'Noor Hassan',
      email: 'noor@gigflow.ai',
      fairnessScore: 0.88,
      reputationIndex: 0.9,
      profile: {
        handle: 'noorhassan',
        bio: 'DEI strategist helping brands craft inclusive stories.',
        primaryNiche: 'dei-strategy',
        secondaryNiches: ['marketing', 'education'],
        audienceSize: 215000,
        growthStage: 'established',
        asymmetryTolerance: 0.4,
        diversityPreference: 0.8,
        contentFormats: ['webinar', 'ebook'],
        collaborationPreferences: {
          preferredFormats: ['panel', 'curriculum design'],
          monetization: 'retainer'
        },
        growthGoals: {
          focus: 'impact',
          nextQuarter: 'launch cross-niche mentorship initiative'
        }
      }
    }
  ];

  type CreatedUser = Awaited<ReturnType<typeof prisma.user.create>>;
  const creators: CreatedUser[] = [];

  for (const seed of creatorSeed) {
    const created = await prisma.user.create({
      data: {
        name: seed.name,
        email: seed.email,
        hashedPassword: password,
        fairnessScore: seed.fairnessScore,
        reputationIndex: seed.reputationIndex,
        profile: {
          create: seed.profile
        }
      },
      include: {
        profile: true
      }
    });
    creators.push(created);
  }

  await prisma.match.create({
    data: {
      creatorAId: creators[0].id,
      creatorBId: creators[1].id,
      compatibilityScore: 0.79,
      fairnessScore: 0.83,
      asymmetryBenefit: 0.42,
      diversityAmplifier: 0.36,
      explanation: {
        overlap: 0.64,
        complementarySkills: 0.88,
        fairness: {
          smallerCreatorAdvantage: 0.44,
          diversityBoost: 0.36
        }
      },
      recommendedActions: {
        nextSteps: ['Share co-stream brief', 'Schedule fairness alignment call']
      }
    }
  });

  await prisma.match.create({
    data: {
      creatorAId: creators[1].id,
      creatorBId: creators[2].id,
      compatibilityScore: 0.68,
      fairnessScore: 0.9,
      asymmetryBenefit: 0.52,
      diversityAmplifier: 0.41,
      explanation: {
        overlap: 0.42,
        complementarySkills: 0.75,
        fairness: {
          mentorshipPotential: 0.8,
          diversityBoost: 0.41
        }
      },
      recommendedActions: {
        nextSteps: ['Draft mentorship charter', 'Define KPI guardrails']
      }
    }
  });

  await prisma.fairnessMetric.createMany({
    data: creators.map((creator) => ({
      profileId: creator.profile?.id,
      score: creator.fairnessScore,
      diversityScore: 0.65,
      biasRisk: 0.12,
      telemetry: {
        equityBudgetRemaining: 0.74,
        recentBiasSignals: []
      }
    }))
  });

  await prisma.biasReport.create({
    data: {
      userId: creators[0].id,
      category: 'bias-matching',
      description: 'Detected imbalance in co-stream compensation split.',
      status: 'resolved',
      resolution: {
        actionTaken: 'Adjusted revenue share to 60/40 with fairness credits'
      }
    }
  });

  await prisma.monitoringLog.createMany({
    data: [
      {
        severity: 'info',
        component: 'matching-engine',
        message: 'Rebalanced fairness credits after peak traffic.',
        payload: {
          rebalancedCredits: 24,
          impactedCreators: 12
        }
      },
      {
        severity: 'warning',
        component: 'bias-monitor',
        message: 'Detected asymmetry spike exceeding tolerance thresholds.',
        payload: {
          campaignId: 'cmp_demo',
          mitigation: 'Applied diversity amplifier boost'
        }
      }
    ]
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
