import Link from 'next/link';
import { ArrowRight, CircleDot, ShieldCheck, Sparkles } from 'lucide-react';

const highlights = [
  {
    title: 'Hybrid Authentication',
    description:
      'Seamlessly onboard creators through Google, Twitter, Whop, or secure email sign-in with continuity for legacy Whop members.',
    icon: ShieldCheck
  },
  {
    title: 'AI-Powered Matching',
    description:
      'Multi-factor compatibility scoring that understands niche overlap, growth intent, fairness budgets, and asymmetry tolerance.',
    icon: Sparkles
  },
  {
    title: 'Fairness & Transparency',
    description:
      'Ethical guardrails, diversity quotas, and real-time fairness telemetry keep the playing field level for every creator.',
    icon: CircleDot
  }
];

export default function MarketingHomePage() {
  return (
    <main className="relative overflow-hidden">
      <section className="relative px-6 py-24 sm:px-12 lg:px-16">
        <div className="mx-auto max-w-5xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/75 px-4 py-1 text-sm text-slate-300">
            <Sparkles className="h-4 w-4 text-brand" />
            Fairness-first creator collaboration intelligence
          </span>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Match smarter. Collaborate fairly. Grow together.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
            GigFlow Matcher blends AI-driven compatibility, ethical guardrails, and
            built-in collaboration tooling to help every creator unlock equitable,
            high-impact partnerships.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/onboarding"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-base font-medium text-white shadow-glow transition hover:scale-[1.02] hover:bg-brand-foreground"
            >
              Get started
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/sign-in"
              className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-6 py-3 text-base font-medium text-slate-200 transition hover:border-brand hover:text-brand"
            >
              View platform tour
            </Link>
          </div>
        </div>
      </section>

      <section className="relative border-t border-slate-800 bg-slate-950/60 px-6 py-20 sm:px-12 lg:px-16">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
          {highlights.map(({ title, description, icon: Icon }) => (
            <div
              key={title}
              className="gradient-border relative rounded-2xl border border-slate-900/80 bg-slate-950/60 p-8"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-semibold">{title}</h3>
              <p className="mt-4 text-sm leading-6 text-slate-300">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative border-t border-slate-800 px-6 py-20 sm:px-12 lg:px-16">
        <div className="mx-auto max-w-5xl space-y-6 text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Built for modern creator teams
          </h2>
          <p className="text-lg text-slate-300">
            A single workspace that unites onboarding, fairness-aware matchmaking, deal rooms, and monitoring—so every partnership stays aligned and equitable.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-6 text-left">
              <h3 className="text-xl font-semibold text-brand">AI Compatibility Stack</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                <li>Adaptive niche graph and audience overlap analysis</li>
                <li>Asymmetry benefit detection for growth-stage creators</li>
                <li>Contextual collaboration suggestions with explainability</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-6 text-left">
              <h3 className="text-xl font-semibold text-brand">Fairness & Trust Layer</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                <li>Bias prevention pipelines with continuous telemetry</li>
                <li>Diversity quotas configurable per campaign</li>
                <li>Bias reporting, escalation, and resolution workflows</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
