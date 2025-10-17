import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth/options';
import prisma from '@/lib/prisma';

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const collaborations = await prisma.collaboration.findMany({
    where: {
      OR: [{ ownerId: session.user.id }, { partnerId: session.user.id }]
    },
    include: {
      match: {
        include: {
          creatorA: true,
          creatorB: true
        }
      },
      analyticsSnapshots: {
        orderBy: { recordedAt: 'desc' },
        take: 10
      }
    },
    orderBy: {
      updatedAt: 'desc'
    }
  });

  return NextResponse.json({ collaborations });
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { matchId, title, summary, terms, milestones } = await request.json();

  if (!matchId || !title) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  const match = await prisma.match.findUnique({
    where: { id: matchId },
    include: {
      creatorA: true,
      creatorB: true
    }
  });

  if (!match) {
    return NextResponse.json({ error: 'Match not found' }, { status: 404 });
  }

  if (![match.creatorAId, match.creatorBId].includes(session.user.id)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const collaboration = await prisma.collaboration.create({
    data: {
      matchId,
      ownerId: match.creatorAId,
      partnerId: match.creatorBId,
      status: 'negotiating',
      title,
      summary,
      terms,
      milestones
    },
    include: {
      match: true
    }
  });

  await prisma.auditLog.create({
    data: {
      userId: session.user.id,
      action: 'COLLABORATION_CREATED',
      metadata: {
        matchId
      }
    }
  });

  return NextResponse.json({ collaboration }, { status: 201 });
}
