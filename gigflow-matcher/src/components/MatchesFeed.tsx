'use client';

import { useState, useEffect } from 'react';
import { 
  HeartIcon, 
  XMarkIcon, 
  HandThumbUpIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import { Match, CreatorProfile } from '@/lib/whop';
import { MatchingAlgorithm, mockCreators } from '@/lib/matching';

interface MatchesFeedProps {
  user: CreatorProfile;
  onMatchAccept: (match: Match) => void;
  onMatchReject: (match: Match) => void;
}

export default function MatchesFeed({ user, onMatchAccept, onMatchReject }: MatchesFeedProps) {
  const [matches, setMatches] = useState<Match[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    niche: 'all',
    seekMentors: false,
    balanceTiers: false,
    amplifyReach: false
  });

  useEffect(() => {
    // Initialize matching algorithm with mock data
    const algorithm = new MatchingAlgorithm(mockCreators);
    const userMatches = algorithm.findMatches(user, 20);
    setMatches(userMatches);
    setLoading(false);
  }, [user]);

  const currentMatch = matches[currentIndex];

  const handleSwipe = (direction: 'left' | 'right') => {
    if (!currentMatch) return;

    if (direction === 'right') {
      onMatchAccept(currentMatch);
    } else {
      onMatchReject(currentMatch);
    }

    setCurrentIndex(prev => prev + 1);
  };

  const getAudienceTier = (size: number) => {
    if (size < 50000) return 'Emerging';
    if (size < 250000) return 'Mid';
    return 'Established';
  };

  const getCompatibilityColor = (score: number) => {
    if (score >= 0.8) return 'text-green-600 bg-green-100';
    if (score >= 0.6) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getFairnessColor = (score: number) => {
    if (score >= 0.9) return 'text-green-600';
    if (score >= 0.7) return 'text-yellow-600';
    return 'text-red-600';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (currentIndex >= matches.length) {
    return (
      <div className="text-center py-12">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gray-100">
          <HandThumbUpIcon className="h-10 w-10 text-gray-400" />
        </div>
        <h3 className="mt-4 text-lg font-medium text-gray-900">No more matches!</h3>
        <p className="mt-2 text-gray-500">
          You&apos;ve seen all available matches. Check back later for new creators.
        </p>
        <button
          onClick={() => setCurrentIndex(0)}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Refresh Matches
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto">
      {/* Filters */}
      <div className="mb-6 space-y-4">
        <div className="flex flex-wrap gap-2">
          <select
            value={filters.niche}
            onChange={(e) => setFilters(prev => ({ ...prev, niche: e.target.value }))}
            className="px-3 py-1 text-sm border border-gray-300 rounded-md"
          >
            <option value="all">All Niches</option>
            <option value="sustainability">Sustainability</option>
            <option value="tech">Tech</option>
            <option value="art">Art</option>
            <option value="fitness">Fitness</option>
          </select>
          
          <label className="flex items-center text-sm">
            <input
              type="checkbox"
              checked={filters.seekMentors}
              onChange={(e) => setFilters(prev => ({ ...prev, seekMentors: e.target.checked }))}
              className="mr-2"
            />
            Seek Mentors
          </label>
        </div>

        {filters.seekMentors && (
          <div className="flex items-center text-sm text-amber-600 bg-amber-50 p-2 rounded">
            <ExclamationTriangleIcon className="h-4 w-4 mr-2" />
            Auto-warn if more than 3 asymmetric matches in queue
          </div>
        )}
      </div>

      {/* Match Card */}
      <div className="relative">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Creator Image */}
          <div className="h-64 bg-gradient-to-br from-blue-400 to-green-400 relative">
            <div className="absolute inset-0 bg-black bg-opacity-20"></div>
            <div className="absolute top-4 right-4">
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getCompatibilityColor(currentMatch.compatibilityScore)}`}>
                {Math.round(currentMatch.compatibilityScore * 100)}% match
              </span>
            </div>
            <div className="absolute bottom-4 left-4 text-white">
              <h2 className="text-2xl font-bold">{currentMatch.creator.name}</h2>
              <p className="text-sm opacity-90 capitalize">{currentMatch.creator.niche} • {getAudienceTier(currentMatch.creator.audienceSize)}</p>
            </div>
          </div>

          {/* Creator Details */}
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">
                    {Math.round(currentMatch.creator.audienceSize / 1000)}K
                  </div>
                  <div className="text-xs text-gray-500">Followers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">
                    ${Math.round(currentMatch.creator.revenueTarget / 1000)}K
                  </div>
                  <div className="text-xs text-gray-500">Revenue Goal</div>
                </div>
              </div>
            </div>

            {/* Goals */}
            <div className="mb-4">
              <h3 className="text-sm font-medium text-gray-700 mb-2">Goals</h3>
              <div className="space-y-1">
                {currentMatch.creator.goals.map((goal, index) => (
                  <div key={index} className="text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded">
                    {goal}
                  </div>
                ))}
              </div>
            </div>

            {/* Match Reasons */}
            <div className="mb-4">
              <h3 className="text-sm font-medium text-gray-700 mb-2">Why this match?</h3>
              <p className="text-sm text-gray-600">{currentMatch.reason}</p>
            </div>

            {/* Fairness & Compatibility Scores */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center">
                <div className={`text-lg font-bold ${getCompatibilityColor(currentMatch.compatibilityScore)}`}>
                  {Math.round(currentMatch.compatibilityScore * 100)}%
                </div>
                <div className="text-xs text-gray-500">Compatibility</div>
              </div>
              <div className="text-center">
                <div className={`text-lg font-bold ${getFairnessColor(currentMatch.fairnessScore)}`}>
                  {Math.round(currentMatch.fairnessScore * 100)}%
                </div>
                <div className="text-xs text-gray-500">Fairness</div>
              </div>
              <div className="text-center">
                <div className={`text-lg font-bold ${getCompatibilityColor(currentMatch.mutualBenefitScore)}`}>
                  {Math.round(currentMatch.mutualBenefitScore * 100)}%
                </div>
                <div className="text-xs text-gray-500">Mutual Benefit</div>
              </div>
            </div>

            {/* Audience Asymmetry Warning */}
            {currentMatch.creator.audienceSize > user.audienceSize * 5 && (
              <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded">
                <div className="flex items-center">
                  <ExclamationTriangleIcon className="h-4 w-4 text-amber-600 mr-2" />
                  <span className="text-sm text-amber-800">
                    High asymmetry: {Math.round(currentMatch.creator.audienceSize / user.audienceSize)}x audience difference
                  </span>
                </div>
              </div>
            )}

            {/* Equity Nudge */}
            <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded">
              <div className="flex items-center">
                <HandThumbUpIcon className="h-4 w-4 text-blue-600 mr-2" />
                <span className="text-sm text-blue-800">
                  Tip: Suggest mutual promos to keep it balanced
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="px-6 pb-6">
            <div className="flex space-x-4">
              <button
                onClick={() => handleSwipe('left')}
                className="flex-1 flex items-center justify-center px-4 py-3 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                <XMarkIcon className="h-5 w-5 mr-2" />
                Pass
              </button>
              <button
                onClick={() => handleSwipe('right')}
                className="flex-1 flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                <HeartIcon className="h-5 w-5 mr-2" />
                Connect
              </button>
            </div>
          </div>
        </div>

        {/* Swipe Instructions */}
        <div className="mt-4 text-center text-sm text-gray-500">
          Swipe right to connect, left to pass • {currentIndex + 1} of {matches.length}
        </div>
      </div>
    </div>
  );
}
