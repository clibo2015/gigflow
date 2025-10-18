'use client';

import { useState, useEffect } from 'react';
import { CreatorProfile } from '@/lib/whop';
import { mockCreators } from '@/lib/matching';
import Layout from '@/components/Layout';
import OnboardingWizard from '@/components/OnboardingWizard';
import Dashboard from '@/components/Dashboard';

export default function Home() {
  const [user, setUser] = useState<CreatorProfile | null>(null);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user has completed onboarding
    const hasCompletedOnboarding = localStorage.getItem('gigflow-onboarding-complete');
    
    if (hasCompletedOnboarding) {
      // Load user profile from localStorage or API
      const savedProfile = localStorage.getItem('gigflow-user-profile');
      if (savedProfile) {
        setUser(JSON.parse(savedProfile));
      } else {
        // Create a mock user for demo
        setUser(mockCreators[0]);
      }
    } else {
      setShowOnboarding(true);
    }
    
    setLoading(false);
  }, []);

  const handleOnboardingComplete = (profile: Partial<CreatorProfile>) => {
    // Create a complete user profile
    const completeProfile: CreatorProfile = {
      id: 'current-user',
      name: 'Current User',
      email: 'user@example.com',
      avatar: '',
      niche: profile.niche || 'tech',
      audienceSize: profile.audienceSize || 30000,
      goals: profile.goals || ['Scale TikTok to 10K followers'],
      revenueTarget: profile.revenueTarget || 5000,
      socialMetrics: profile.socialMetrics || { twitter: 15000, tiktok: 8000 },
      fairnessWeight: profile.fairnessWeight || 1.0,
      tier: 'free',
      createdAt: new Date(),
    };

    setUser(completeProfile);
    setShowOnboarding(false);
    
    // Save to localStorage
    localStorage.setItem('gigflow-user-profile', JSON.stringify(completeProfile));
    localStorage.setItem('gigflow-onboarding-complete', 'true');
  };

  // const handleLogout = () => {
  //   localStorage.removeItem('gigflow-user-profile');
  //   localStorage.removeItem('gigflow-onboarding-complete');
  //   setUser(null);
  //   setShowOnboarding(true);
  // };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading GigFlow...</p>
        </div>
      </div>
    );
  }

  if (showOnboarding) {
    return <OnboardingWizard onComplete={handleOnboardingComplete} />;
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
            <svg className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h2 className="mt-6 text-2xl font-bold text-gray-900">Welcome to GigFlow</h2>
          <p className="mt-2 text-gray-600">
            Connect with creators, grow together, and build meaningful collaborations.
          </p>
          <button
            onClick={() => setShowOnboarding(true)}
            className="mt-6 w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
          >
            Get Started
          </button>
        </div>
      </div>
    );
  }

  return (
    <Layout>
      <Dashboard user={user} />
    </Layout>
  );
}
