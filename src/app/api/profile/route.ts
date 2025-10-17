import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth/options';
import prisma from '@/lib/prisma';
import { profileSchema } from '@/lib/validators/profile';

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const profile = await prisma.creatorProfile.findUnique({
    where: { userId: session.user.id },
    include: {
      user: true
    }
  });

  if (!profile) {
    return NextResponse.json({ profile: null });
  }

  const fairnessSnapshots = await prisma.fairnessMetric.findMany({
    where: { profileId: profile.id },
    orderBy: { recordedAt: 'desc' },
    take: 12
  });

  return NextResponse.json({ profile, fairnessSnapshots });
}

export async function PUT(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const payload = profileSchema.safeParse(body);

  if (!payload.success) {
    return NextResponse.json({ error: 'Invalid payload', details: payload.error.flatten() }, { status: 422 });
  }

  const profile = await prisma.creatorProfile.upsert({
    where: { userId: session.user.id },
    create: {
      userId: session.user.id,
      handle: `${session.user.name?.toLowerCase().replace(/[^a-z0-9]/g, '') ?? 'creator'}-${
        session.user.id.slice(0, 6)
      }`,
      ...payload.data
    },
    update: {
      ...payload.data
    }
  });

  if (!profile.onboardingCompletedAt) {
    await prisma.creatorProfile.update({
      where: { id: profile.id },
      data: { onboardingCompletedAt: new Date() }
    });
  }

  await prisma.auditLog.create({
    data: {
      userId: session.user.id,
      action: 'PROFILE_UPDATED',
      metadata: {
        fields: Object.keys(payload.data)
      }
    }
  });

  return NextResponse.json({ profile });
}
