// Whop SDK integration will be added in production
// For now, we'll use mock data

// Types for our application
export interface CreatorProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  niche: string;
  audienceSize: number;
  goals: string[];
  revenueTarget: number;
  socialMetrics: {
    twitter?: number;
    tiktok?: number;
    instagram?: number;
    youtube?: number;
  };
  fairnessWeight: number;
  tier: 'free' | 'basic' | 'premium' | 'premium_plus';
  createdAt: Date;
}

export interface Match {
  id: string;
  creator: CreatorProfile;
  compatibilityScore: number;
  fairnessScore: number;
  mutualBenefitScore: number;
  reason: string;
  createdAt: Date;
}

export interface Collaboration {
  id: string;
  participants: CreatorProfile[];
  status: 'planning' | 'active' | 'completed' | 'paused';
  deal: {
    revenueSplit: number[];
    affiliatePercentage: number;
    flatFee?: number;
    terms: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

// Utility functions
export const getCreatorProfile = async (userId: string): Promise<CreatorProfile | null> => {
  try {
    // For demo purposes, return a mock profile
    // In production, this would fetch from Whop API and your database
    return {
      id: userId,
      name: 'Demo User',
      email: 'demo@example.com',
      avatar: '',
      niche: 'tech',
      audienceSize: 30000,
      goals: ['Scale TikTok to 10K followers'],
      revenueTarget: 5000,
      socialMetrics: {
        twitter: 15000,
        tiktok: 8000,
        instagram: 7000,
      },
      fairnessWeight: 1.0,
      tier: 'free',
      createdAt: new Date(),
    };
  } catch (error) {
    console.error('Error fetching creator profile:', error);
    return null;
  }
};

export const checkMembershipTier = async (): Promise<string> => {
  try {
    // For demo purposes, return free tier
    // In production, this would check actual Whop memberships
    return 'free';
  } catch (error) {
    console.error('Error checking membership tier:', error);
    return 'free';
  }
};
