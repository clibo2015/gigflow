import { CreatorProfile, Match } from './whop';

// Niche diversity weights - boost underrepresented niches
const NICHE_WEIGHTS: Record<string, number> = {
  'sustainability': 1.15,
  'art': 1.12,
  'poetry': 1.18,
  'crypto': 1.08,
  'fitness': 1.05,
  'tech': 1.0,
  'business': 0.95,
  'coaching': 0.98,
  'ecommerce': 1.02,
  'content': 1.0,
};

// Audience size categories for fairness
const AUDIENCE_CATEGORIES = {
  emerging: { min: 0, max: 50000 },
  mid: { min: 50000, max: 250000 },
  established: { min: 250000, max: Infinity },
};

export class MatchingAlgorithm {
  private creators: CreatorProfile[] = [];
  private diversityQuota = 0.3; // 30% cross-niche minimum

  constructor(creators: CreatorProfile[]) {
    this.creators = creators;
  }

  // Main matching function with fairness considerations
  findMatches(user: CreatorProfile, limit: number = 10): Match[] {
    const matches: Match[] = [];
    
    for (const creator of this.creators) {
      if (creator.id === user.id) continue;
      
      const compatibilityScore = this.calculateCompatibility(user, creator);
      const fairnessScore = this.calculateFairnessScore(user, creator);
      const mutualBenefitScore = this.calculateMutualBenefit(user, creator);
      
      // Apply fairness penalties for one-sided deals
      const finalScore = this.applyFairnessPenalties(
        compatibilityScore,
        fairnessScore,
        mutualBenefitScore,
        user,
        creator
      );
      
      if (finalScore > 0.6) { // Minimum threshold
        matches.push({
          id: `${user.id}-${creator.id}`,
          creator,
          compatibilityScore,
          fairnessScore,
          mutualBenefitScore,
          reason: this.generateMatchReason(user, creator, finalScore),
          createdAt: new Date(),
        });
      }
    }
    
    // Sort by final score and apply diversity quota
    return this.applyDiversityQuota(matches, user, limit);
  }

  private calculateCompatibility(user: CreatorProfile, creator: CreatorProfile): number {
    let score = 0;
    
    // Goal similarity (40% weight)
    const goalSimilarity = this.calculateGoalSimilarity(user.goals, creator.goals);
    score += goalSimilarity * 0.4;
    
    // Niche compatibility (30% weight)
    const nicheCompatibility = this.calculateNicheCompatibility(user.niche, creator.niche);
    score += nicheCompatibility * 0.3;
    
    // Audience asymmetry benefit (30% weight)
    const audienceBenefit = this.calculateAudienceBenefit(user.audienceSize, creator.audienceSize);
    score += audienceBenefit * 0.3;
    
    return Math.min(score, 1.0);
  }

  private calculateGoalSimilarity(userGoals: string[], creatorGoals: string[]): number {
    // Simple keyword matching - in production, use embeddings
    const userKeywords = userGoals.join(' ').toLowerCase().split(' ');
    const creatorKeywords = creatorGoals.join(' ').toLowerCase().split(' ');
    
    const commonKeywords = userKeywords.filter(keyword => 
      creatorKeywords.some(ck => ck.includes(keyword) || keyword.includes(ck))
    );
    
    return commonKeywords.length / Math.max(userKeywords.length, creatorKeywords.length);
  }

  private calculateNicheCompatibility(userNiche: string, creatorNiche: string): number {
    if (userNiche === creatorNiche) return 0.8; // Same niche
    
    // Cross-niche compatibility matrix
    const compatibilityMatrix: Record<string, Record<string, number>> = {
      'tech': { 'business': 0.9, 'coaching': 0.7, 'crypto': 0.8, 'fitness': 0.3 },
      'fitness': { 'health': 0.9, 'lifestyle': 0.8, 'coaching': 0.7, 'tech': 0.3 },
      'art': { 'design': 0.9, 'content': 0.8, 'poetry': 0.7, 'business': 0.4 },
      'business': { 'coaching': 0.9, 'tech': 0.8, 'ecommerce': 0.9, 'art': 0.4 },
    };
    
    return compatibilityMatrix[userNiche]?.[creatorNiche] || 0.5;
  }

  private calculateAudienceBenefit(userSize: number, creatorSize: number): number {
    const ratio = creatorSize / userSize;
    
    // Optimal range: 2x to 10x audience difference
    if (ratio >= 2 && ratio <= 10) return 0.9;
    if (ratio >= 1.5 && ratio <= 15) return 0.7;
    if (ratio >= 1.2 && ratio <= 20) return 0.5;
    
    return 0.3; // Too similar or too different
  }

  private calculateFairnessScore(user: CreatorProfile, creator: CreatorProfile): number {
    let score = 1.0;
    
    // Apply niche diversity boost
    const userNicheWeight = NICHE_WEIGHTS[user.niche] || 1.0;
    const creatorNicheWeight = NICHE_WEIGHTS[creator.niche] || 1.0;
    
    score *= (userNicheWeight + creatorNicheWeight) / 2;
    
    // Boost underrepresented creators
    if (user.audienceSize < 10000) score *= 1.1;
    if (creator.audienceSize < 10000) score *= 1.1;
    
    return Math.min(score, 1.5); // Cap at 1.5x boost
  }

  private calculateMutualBenefit(user: CreatorProfile, creator: CreatorProfile): number {
    const userBenefit = this.calculateAudienceBenefit(user.audienceSize, creator.audienceSize);
    const creatorBenefit = this.calculateAudienceBenefit(creator.audienceSize, user.audienceSize);
    
    // Penalize heavily one-sided benefits
    const benefitRatio = Math.max(userBenefit, creatorBenefit) / Math.min(userBenefit, creatorBenefit);
    if (benefitRatio > 3) return 0.3; // Too one-sided
    
    return (userBenefit + creatorBenefit) / 2;
  }

  private applyFairnessPenalties(
    compatibility: number,
    fairness: number,
    mutualBenefit: number,
    user: CreatorProfile,
    creator: CreatorProfile
  ): number {
    let finalScore = (compatibility + fairness + mutualBenefit) / 3;
    
    // Penalty for excessive asymmetry (>50% difference)
    const audienceRatio = Math.max(user.audienceSize, creator.audienceSize) / 
                         Math.min(user.audienceSize, creator.audienceSize);
    if (audienceRatio > 5) {
      finalScore *= 0.8; // 20% penalty
    }
    
    // Penalty for same-tier only matches (encourage diversity)
    const userTier = this.getAudienceTier(user.audienceSize);
    const creatorTier = this.getAudienceTier(creator.audienceSize);
    if (userTier === creatorTier && userTier !== 'emerging') {
      finalScore *= 0.9; // 10% penalty for same-tier matches
    }
    
    return finalScore;
  }

  private getAudienceTier(audienceSize: number): string {
    if (audienceSize < AUDIENCE_CATEGORIES.emerging.max) return 'emerging';
    if (audienceSize < AUDIENCE_CATEGORIES.mid.max) return 'mid';
    return 'established';
  }

  private applyDiversityQuota(matches: Match[], user: CreatorProfile, limit: number): Match[] {
    const sortedMatches = matches.sort((a, b) => 
      (b.compatibilityScore + b.fairnessScore + b.mutualBenefitScore) / 3 - 
      (a.compatibilityScore + a.fairnessScore + a.mutualBenefitScore) / 3
    );
    
    const crossNicheMatches = sortedMatches.filter(m => m.creator.niche !== user.niche);
    const sameNicheMatches = sortedMatches.filter(m => m.creator.niche === user.niche);
    
    const crossNicheCount = Math.ceil(limit * this.diversityQuota);
    const sameNicheCount = limit - crossNicheCount;
    
    return [
      ...crossNicheMatches.slice(0, crossNicheCount),
      ...sameNicheMatches.slice(0, sameNicheCount),
    ].slice(0, limit);
  }

  private generateMatchReason(user: CreatorProfile, creator: CreatorProfile, score: number): string {
    const reasons = [];
    
    if (creator.niche !== user.niche) {
      reasons.push(`Cross-niche synergy: ${creator.niche} + ${user.niche}`);
    }
    
    const audienceRatio = creator.audienceSize / user.audienceSize;
    if (audienceRatio > 2) {
      reasons.push(`${Math.round(audienceRatio)}x audience boost potential`);
    } else if (audienceRatio < 0.5) {
      reasons.push(`Mentorship opportunity for ${creator.name}`);
    }
    
    if (score > 0.8) {
      reasons.push('High compatibility match');
    }
    
    return reasons.join(' • ') || 'Good potential for mutual growth';
  }
}

// Mock data for development
export const mockCreators: CreatorProfile[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    email: 'sarah@example.com',
    niche: 'sustainability',
    audienceSize: 15000,
    goals: ['Scale TikTok to 50K followers', 'Launch eco-product line'],
    revenueTarget: 3000,
    socialMetrics: { tiktok: 8000, instagram: 7000 },
    fairnessWeight: 1.15,
    tier: 'free',
    createdAt: new Date(),
  },
  {
    id: '2',
    name: 'Marcus Johnson',
    email: 'marcus@example.com',
    niche: 'tech',
    audienceSize: 250000,
    goals: ['Expand to YouTube', 'Build SaaS community'],
    revenueTarget: 15000,
    socialMetrics: { twitter: 200000, youtube: 50000 },
    fairnessWeight: 1.0,
    tier: 'premium',
    createdAt: new Date(),
  },
  {
    id: '3',
    name: 'Elena Rodriguez',
    email: 'elena@example.com',
    niche: 'art',
    audienceSize: 5000,
    goals: ['Reach 25K Instagram followers', 'Sell first NFT collection'],
    revenueTarget: 2000,
    socialMetrics: { instagram: 5000, twitter: 2000 },
    fairnessWeight: 1.18,
    tier: 'free',
    createdAt: new Date(),
  },
  {
    id: '4',
    name: 'David Kim',
    email: 'david@example.com',
    niche: 'fitness',
    audienceSize: 80000,
    goals: ['Launch fitness app', 'Partner with supplement brands'],
    revenueTarget: 8000,
    socialMetrics: { instagram: 60000, tiktok: 20000 },
    fairnessWeight: 1.05,
    tier: 'basic',
    createdAt: new Date(),
  },
];
