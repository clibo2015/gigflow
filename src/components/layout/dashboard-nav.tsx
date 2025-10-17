'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Flame, LayoutDashboard, LineChart, Scale, Users } from 'lucide-react';
import { signOut } from 'next-auth/react';
import { cn } from '@/lib/utils';

const navigation = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/matches', label: 'Matches', icon: Users },
  { href: '/collaborations', label: 'Collaborations', icon: Flame },
  { href: '/fairness', label: 'Fairness', icon: Scale },
  { href: '/analytics', label: 'Analytics', icon: LineChart }
];

interface DashboardNavProps {
  user: {
    id: string;
    name?: string | null;
    image?: string | null;
    fairnessScore?: number | null;
  };
}

export default function DashboardNav({ user }: DashboardNavProps) {
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-900/80 bg-slate-950/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-12">
        <Link href="/dashboard" className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.3em]">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand/10 text-brand">
            <Scale className="h-5 w-5" />
          </span>
          GigFlow Matcher
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navigation.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  'flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition',
                  active
                    ? 'bg-brand/10 text-brand'
                    : 'text-slate-300 hover:bg-slate-900/60 hover:text-slate-100'
                )}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden text-right text-xs font-medium leading-tight sm:block">
            <div className="text-slate-200">{user.name ?? 'Creator'}</div>
            <div className="text-slate-500">Fairness score: {(user.fairnessScore ?? 0.5).toFixed(2)}</div>
          </div>
          <button
            onClick={() => signOut({ callbackUrl: '/' })}
            className="rounded-full border border-slate-800 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-300 transition hover:border-brand hover:text-brand"
          >
            Sign out
          </button>
        </div>
      </div>
    </header>
  );
}
