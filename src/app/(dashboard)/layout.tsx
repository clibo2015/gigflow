import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/auth/options';
import DashboardNav from '@/components/layout/dashboard-nav';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default async function DashboardLayout({ children }: DashboardLayoutProps) {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect('/sign-in');
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-950">
      <DashboardNav user={session.user} />
      <main className="flex flex-1 flex-col gap-8 px-6 pb-12 pt-28 sm:px-12">
        {children}
      </main>
    </div>
  );
}
