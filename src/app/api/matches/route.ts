import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth/options';
import { computeMatchesForUser } from '@/lib/matching/engine';
import prisma from '@/lib/prisma';

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const matches = await computeMatchesForUser(session.user.id);
  return NextResponse.json({ matches });
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const {
    candidateId,
    status = 'pending',
    compositeScore = 0,
    fairnessScore = 0,
    asymmetryBenefit = 0,
    diversityAmplifier = 0,
    breakdown,
    actions
  } = body;

  if (!candidateId) {
    return NextResponse.json({ error: 'Missing candidateId' }, { status: 400 });
  }

  const matched = await prisma.match.upsert({
    where: {
      creatorAId_creatorBId: {
        creatorAId: session.user.id,
        creatorBId: candidateId
      }
    },
    update: {
      status,
      compatibilityScore: compositeScore,
      fairnessScore,
      asymmetryBenefit,
      diversityAmplifier,
      explanation: breakdown ?? {},
      recommendedActions: actions ?? []
    },
    create: {
      creatorAId: session.user.id,
      creatorBId: candidateId,
      compatibilityScore: compositeScore,
      fairnessScore,
      asymmetryBenefit,
      diversityAmplifier,
      explanation: breakdown ?? {},
      recommendedActions: actions ?? []
    }
  });

  return NextResponse.json({ match: matched }, { status: 201 });
}
