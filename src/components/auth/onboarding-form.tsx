'use client';

import { useState } from 'react';
import type { ProfileInput } from '@/lib/validators/profile';

interface OnboardingFormProps {
  defaultValues?: ProfileInput;
}

const growthStages = [
  { value: 'emerging', label: 'Emerging' },
  { value: 'scaling', label: 'Scaling' },
  { value: 'established', label: 'Established' },
  { value: 'enterprise', label: 'Enterprise' }
];

const formatOptions = ['Video', 'Podcast', 'Newsletter', 'Live-stream', 'Workshop', 'Ebook'];

export default function OnboardingForm({ defaultValues }: OnboardingFormProps) {
  const [formState, setFormState] = useState<ProfileInput>(
    defaultValues ?? {
      bio: '',
      primaryNiche: '',
      secondaryNiches: [],
      audienceSize: 0,
      growthStage: 'emerging',
      asymmetryTolerance: 0.3,
      diversityPreference: 0.4,
      mentorSeeking: false,
      monetizationFocus: 'hybrid',
      contentFormats: [],
      collaborationPreferences: {
        preferredFormats: [],
        monetization: 'flexible'
      },
      growthGoals: {
        focus: '',
        nextQuarter: ''
      },
      fairnessPreferences: {
        fairnessFloor: 0.5
      },
      availability: {},
      successMetrics: {}
    }
  );

  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleChange = <K extends keyof ProfileInput>(key: K, value: ProfileInput[K]) => {
    setFormState((previous) => ({
      ...previous,
      [key]: value
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setMessage(null);

    const payload: ProfileInput = {
      ...formState,
      secondaryNiches: Array.isArray(formState.secondaryNiches)
        ? formState.secondaryNiches
        : String(formState.secondaryNiches ?? '')
            .split(',')
            .map((item) => item.trim())
            .filter(Boolean),
      contentFormats: Array.isArray(formState.contentFormats)
        ? formState.contentFormats
        : String(formState.contentFormats ?? '')
            .split(',')
            .map((item) => item.trim())
            .filter(Boolean)
    } as ProfileInput;

    const response = await fetch('/api/profile', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (response.ok) {
      setMessage('Profile saved successfully.');
    } else {
      const details = await response.json();
      setMessage(details.error ?? 'Unable to save profile.');
    }

    setSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 text-sm text-slate-200">
      <section className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Primary niche</label>
          <input
            value={formState.primaryNiche}
            onChange={(event) => handleChange('primaryNiche', event.target.value)}
            required
            className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Secondary niches</label>
          <input
            value={formState.secondaryNiches.join(', ')}
            onChange={(event) => handleChange('secondaryNiches', event.target.value.split(',').map((item) => item.trim()))}
            placeholder="e.g. productivity, sustainability"
            className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Audience size</label>
          <input
            type="number"
            value={formState.audienceSize}
            min={0}
            onChange={(event) => handleChange('audienceSize', Number(event.target.value))}
            className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Growth stage</label>
          <select
            value={formState.growthStage}
            onChange={(event) => handleChange('growthStage', event.target.value)}
            className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2"
          >
            {growthStages.map((stage) => (
              <option key={stage.value} value={stage.value}>
                {stage.label}
              </option>
            ))}
          </select>
        </div>
      </section>

      <section className="space-y-4">
        <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Bio</label>
        <textarea
          value={formState.bio ?? ''}
          onChange={(event) => handleChange('bio', event.target.value)}
          rows={4}
          placeholder="Share your collaboration philosophy and speciality."
          className="w-full rounded-2xl border border-slate-800 bg-slate-950/70 px-4 py-3"
        />
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Asymmetry tolerance</label>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={formState.asymmetryTolerance}
            onChange={(event) => handleChange('asymmetryTolerance', Number(event.target.value))}
            className="w-full"
          />
          <span className="text-xs text-slate-400">{(formState.asymmetryTolerance * 100).toFixed(0)}%</span>
        </div>
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Diversity preference</label>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={formState.diversityPreference}
            onChange={(event) => handleChange('diversityPreference', Number(event.target.value))}
            className="w-full"
          />
          <span className="text-xs text-slate-400">{(formState.diversityPreference * 100).toFixed(0)}%</span>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="space-y-3">
          <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Formats</label>
          <div className="flex flex-wrap gap-2">
            {formatOptions.map((format) => {
              const active = formState.contentFormats.includes(format.toLowerCase());
              return (
                <button
                  type="button"
                  key={format}
                  onClick={() => {
                    handleChange(
                      'contentFormats',
                      active
                        ? formState.contentFormats.filter((item) => item !== format.toLowerCase())
                        : [...formState.contentFormats, format.toLowerCase()]
                    );
                  }}
                  className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                    active ? 'border-brand bg-brand/10 text-brand' : 'border-slate-800 text-slate-300'
                  }`}
                >
                  {format}
                </button>
              );
            })}
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Mentor seeking</label>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleChange('mentorSeeking', true)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold ${
                formState.mentorSeeking ? 'border-brand bg-brand/10 text-brand' : 'border-slate-800 text-slate-300'
              }`}
            >
              Yes
            </button>
            <button
              type="button"
              onClick={() => handleChange('mentorSeeking', false)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold ${
                !formState.mentorSeeking ? 'border-brand bg-brand/10 text-brand' : 'border-slate-800 text-slate-300'
              }`}
            >
              No
            </button>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Fairness floor</label>
          <input
            type="number"
            min={0}
            max={1}
            step={0.05}
            value={formState.fairnessPreferences?.fairnessFloor ?? 0.5}
            onChange={(event) =>
              handleChange('fairnessPreferences', {
                ...formState.fairnessPreferences,
                fairnessFloor: Number(event.target.value)
              })
            }
            className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Growth goal</label>
          <input
            value={formState.growthGoals?.focus ?? ''}
            onChange={(event) =>
              handleChange('growthGoals', {
                ...formState.growthGoals,
                focus: event.target.value
              })
            }
            placeholder="e.g. new community tier"
            className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2"
          />
        </div>
      </section>

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-foreground disabled:cursor-not-allowed disabled:bg-slate-800"
      >
        {submitting ? 'Saving...' : 'Save profile'}
      </button>

      {message && <p className="text-center text-xs text-slate-300">{message}</p>}
    </form>
  );
}
