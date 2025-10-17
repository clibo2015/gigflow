import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth/options';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { category, description, matchId, collaborationId } = await request.json();

  if (!category || !description) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  const report = await prisma.biasReport.create({
    data: {
      userId: session.user.id,
      category,
      description,
      matchId,
      collaborationId
    }
  });

  await prisma.auditLog.create({
    data: {
      userId: session.user.id,
      action: 'BIAS_REPORTED',
      metadata: {
        reportId: report.id,
        category
      }
    }
  });

  return NextResponse.json({ report }, { status: 201 });
}
