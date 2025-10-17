import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Providers from '@/components/layout/providers';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter'
});

export const metadata: Metadata = {
  title: 'GigFlow Matcher – Fair AI Collaborations for Creators',
  description:
    'GigFlow Matcher pairs content creators using fairness-first AI, hybrid authentication, and transparent collaboration tooling.'
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} bg-slate-950 text-slate-50`}> 
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
