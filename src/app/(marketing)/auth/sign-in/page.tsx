'use client';

import { signIn } from 'next-auth/react';
import { useState } from 'react';
import { FaGoogle, FaTwitter } from 'react-icons/fa';
import { MonitorSmartphone, Sparkle } from 'lucide-react';
import { ButtonHTMLAttributes } from 'react';

const oauthProviders = [
  { id: 'google', label: 'Continue with Google', icon: FaGoogle },
  { id: 'twitter', label: 'Continue with Twitter', icon: FaTwitter },
  { id: 'whop', label: 'Sign in with Whop', icon: MonitorSmartphone }
];

function ProviderButton({
  providerId,
  label,
  icon: Icon,
  ...props
}: {
  providerId: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  const handleClick = () => signIn(providerId, { callbackUrl: '/dashboard' });
  return (
    <button
      onClick={handleClick}
      {...props}
      className="flex w-full items-center justify-between rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-left text-sm font-medium text-slate-200 transition hover:border-brand hover:text-brand"
    >
      <span className="flex items-center gap-3">
        <Icon className="h-5 w-5" />
        {label}
      </span>
      <Sparkle className="h-4 w-4 text-brand" />
    </button>
  );
}

export default function SignInPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleEmailSignIn = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await signIn('credentials', {
      email,
      password,
      callbackUrl: '/dashboard'
    });
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-6 py-16">
      <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-950/80 p-8 shadow-xl shadow-brand/10">
        <h1 className="text-2xl font-semibold tracking-tight">Welcome to GigFlow</h1>
        <p className="mt-3 text-sm text-slate-300">
          Choose a sign-in method to access the fairness-first collaboration workspace.
        </p>

        <div className="mt-10 space-y-3">
          {oauthProviders.map((provider) => (
            <ProviderButton key={provider.id} {...provider} />
          ))}
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6">
          <form onSubmit={handleEmailSignIn} className="space-y-4">
            <div>
              <label className="text-xs uppercase tracking-wide text-slate-400">Email</label>
              <input
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                type="email"
                required
                className="mt-1 w-full rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2 text-sm focus:border-brand focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-wide text-slate-400">Password</label>
              <input
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                type="password"
                required
                className="mt-1 w-full rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2 text-sm focus:border-brand focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white shadow-glow transition hover:bg-brand-foreground"
            >
              Continue with email
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
