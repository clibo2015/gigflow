import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/auth/options';
import prisma from '@/lib/prisma';
import CollaborationTimeline from '@/components/collaboration/collaboration-timeline';

export default async function CollaborationsPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect('/sign-in');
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
      messages: {
        orderBy: { sentAt: 'desc' },
        take: 8
      },
      analyticsSnapshots: {
        orderBy: { recordedAt: 'desc' },
        take: 6
      }
    },
    orderBy: { updatedAt: 'desc' }
  });

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
      <header>
        <h1 className="text-3xl font-semibold text-slate-100">Collaboration rooms</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          Manage negotiation threads, fairness milestones, and success indicators from a single ethical collaboration workspace.
        </p>
      </header>

      <CollaborationTimeline collaborations={collaborations} />
    </div>
  );
}
