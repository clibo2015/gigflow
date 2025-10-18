'use client';

import { useState } from 'react';
import { CheckIcon, ArrowRightIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';
import { CreatorProfile } from '@/lib/whop';

interface OnboardingWizardProps {
  onComplete: (profile: Partial<CreatorProfile>) => void;
}

const NICHE_OPTIONS = [
  'sustainability', 'art', 'poetry', 'crypto', 'fitness', 'tech', 
  'business', 'coaching', 'ecommerce', 'content', 'health', 'lifestyle',
  'design', 'music', 'gaming', 'education', 'finance', 'travel',
  'food', 'fashion', 'photography', 'writing', 'podcasting'
];

const AUDIENCE_TIERS = [
  { value: 'emerging', label: 'Emerging (<50K followers)', description: 'Your stage for best matches' },
  { value: 'mid', label: 'Mid (50K-250K followers)', description: 'Growing influence and reach' },
  { value: 'established', label: 'Established (250K+ followers)', description: 'Proven audience and impact' }
];

export default function OnboardingWizard({ onComplete }: OnboardingWizardProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [profile, setProfile] = useState<Partial<CreatorProfile>>({
    niche: '',
    audienceSize: 0,
    goals: [],
    revenueTarget: 0,
    socialMetrics: {},
    fairnessWeight: 1.0,
    tier: 'free'
  });

  const steps = [
    { title: 'Welcome', description: 'Let\'s set up your creator profile' },
    { title: 'Basics', description: 'Tell us about your niche and audience' },
    { title: 'Goals', description: 'What do you want to achieve?' },
    { title: 'Profile', description: 'Polish your profile' }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(profile);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const updateProfile = (updates: Partial<CreatorProfile>) => {
    setProfile(prev => ({ ...prev, ...updates }));
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-100">
              <svg className="h-10 w-10 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h2 className="mt-6 text-3xl font-bold text-gray-900">
              Unlock collabs that 3x your growth
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Fairly for every niche and level. Outline your goals to start matching.
            </p>
            <div className="mt-6 rounded-lg bg-green-50 p-4">
              <p className="text-sm text-green-800">
                <strong>Equity Promise:</strong> GigFlow boosts all creators equally&mdash;no size or niche bias.
              </p>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                What&apos;s your niche? (Choose one or add custom)
              </label>
              <div className="grid grid-cols-3 gap-2">
                {NICHE_OPTIONS.slice(0, 12).map((niche) => (
                  <button
                    key={niche}
                    onClick={() => updateProfile({ niche })}
                    className={`px-3 py-2 text-sm rounded-md border ${
                      profile.niche === niche
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {niche.charAt(0).toUpperCase() + niche.slice(1)}
                  </button>
                ))}
              </div>
              <input
                type="text"
                placeholder="Custom niche..."
                className="mt-3 w-full px-3 py-2 border border-gray-300 rounded-md"
                onChange={(e) => updateProfile({ niche: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Your audience tier (no judgment&mdash;frame as your stage for best matches)
              </label>
              <div className="space-y-3">
                {AUDIENCE_TIERS.map((tier) => (
                  <label key={tier.value} className="flex items-start">
                    <input
                      type="radio"
                      name="audienceTier"
                      value={tier.value}
                      onChange={(e) => {
                        const size = e.target.value === 'emerging' ? 25000 : 
                                   e.target.value === 'mid' ? 150000 : 500000;
                        updateProfile({ audienceSize: size });
                      }}
                      className="mt-1 h-4 w-4 text-blue-600 border-gray-300"
                    />
                    <div className="ml-3">
                      <div className="text-sm font-medium text-gray-700">{tier.label}</div>
                      <div className="text-sm text-gray-500">{tier.description}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Top growth goal (e.g., &quot;Double IG followers in 30 days&quot;)
              </label>
              <input
                type="text"
                placeholder="Enter your main goal..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                onChange={(e) => updateProfile({ goals: [e.target.value] })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Revenue target ($/month)
              </label>
              <input
                type="number"
                placeholder="5000"
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                onChange={(e) => updateProfile({ revenueTarget: parseInt(e.target.value) || 0 })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Key metrics (followers on X/TikTok)
              </label>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Twitter/X</label>
                  <input
                    type="number"
                    placeholder="15000"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    onChange={(e) => updateProfile({ 
                      socialMetrics: { 
                        ...profile.socialMetrics, 
                        twitter: parseInt(e.target.value) || 0 
                      } 
                    })}
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">TikTok</label>
                  <input
                    type="number"
                    placeholder="8000"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    onChange={(e) => updateProfile({ 
                      socialMetrics: { 
                        ...profile.socialMetrics, 
                        tiktok: parseInt(e.target.value) || 0 
                      } 
                    })}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700">Match preferences</label>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input type="checkbox" className="h-4 w-4 text-blue-600 border-gray-300 rounded" />
                  <span className="ml-2 text-sm text-gray-700">Seek Mentors (asymmetric with bigger creators)</span>
                </label>
                <label className="flex items-center">
                  <input type="checkbox" className="h-4 w-4 text-blue-600 border-gray-300 rounded" />
                  <span className="ml-2 text-sm text-gray-700">Balance Tiers (similar size for equity)</span>
                </label>
                <label className="flex items-center">
                  <input type="checkbox" className="h-4 w-4 text-blue-600 border-gray-300 rounded" />
                  <span className="ml-2 text-sm text-gray-700">Amplify Reach (pair with up-and-comers)</span>
                </label>
              </div>
              <p className="text-xs text-gray-500">
                We ensure fair exposure—small creators appear in 50% of vet feeds.
              </p>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Bio (optional)
              </label>
              <textarea
                rows={3}
                placeholder="Tell other creators about yourself..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Profile photo (optional)
              </label>
              <div className="flex items-center space-x-4">
                <div className="h-16 w-16 rounded-full bg-gray-200 flex items-center justify-center">
                  <svg className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <button className="px-4 py-2 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50">
                  Upload Photo
                </button>
              </div>
            </div>

            <div className="rounded-lg bg-blue-50 p-4">
              <h3 className="text-sm font-medium text-blue-900 mb-2">Diversity Quiz</h3>
              <p className="text-sm text-blue-800 mb-3">
                Prefer matches from varied niches? This helps us tune our algorithm for better diversity.
              </p>
              <label className="flex items-center">
                <input type="checkbox" className="h-4 w-4 text-blue-600 border-gray-300 rounded" />
                <span className="ml-2 text-sm text-blue-800">Yes, I prefer diverse cross-niche matches</span>
              </label>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Progress bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">
                Step {currentStep + 1} of {steps.length}
              </span>
              <span className="text-sm text-gray-500">
                {Math.round(((currentStep + 1) / steps.length) * 100)}% complete
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Step content */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              {steps[currentStep].title}
            </h1>
            <p className="text-gray-600 mb-6">
              {steps[currentStep].description}
            </p>
            {renderStep()}
          </div>

          {/* Navigation */}
          <div className="flex justify-between">
            <button
              onClick={handleBack}
              disabled={currentStep === 0}
              className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ArrowLeftIcon className="h-4 w-4 mr-2" />
              Back
            </button>
            <button
              onClick={handleNext}
              className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700"
            >
              {currentStep === steps.length - 1 ? 'Complete Setup' : 'Next'}
              {currentStep === steps.length - 1 ? (
                <CheckIcon className="h-4 w-4 ml-2" />
              ) : (
                <ArrowRightIcon className="h-4 w-4 ml-2" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
