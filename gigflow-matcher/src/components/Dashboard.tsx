'use client';

import { useState, useEffect } from 'react';
import { 
  ChartBarIcon, 
  UsersIcon, 
  CurrencyDollarIcon,
  HandThumbUpIcon,
  ArrowTrendingUpIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import { CreatorProfile, Match, Collaboration } from '@/lib/whop';
import { MatchingAlgorithm, mockCreators } from '@/lib/matching';
import MatchesFeed from './MatchesFeed';

interface DashboardProps {
  user: CreatorProfile;
}

export default function Dashboard({ user }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'matches' | 'collabs' | 'revenue'>('overview');
  const [matches, setMatches] = useState<Match[]>([]);
  const [collaborations] = useState<Collaboration[]>([]);
  const [acceptedMatches, setAcceptedMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize with mock data
    const algorithm = new MatchingAlgorithm(mockCreators);
    const userMatches = algorithm.findMatches(user, 10);
    setMatches(userMatches);
    setLoading(false);
  }, [user]);

  const handleMatchAccept = (match: Match) => {
    setAcceptedMatches(prev => [...prev, match]);
    // In a real app, this would create a collaboration
    console.log('Match accepted:', match);
  };

  const handleMatchReject = (match: Match) => {
    console.log('Match rejected:', match);
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'free': return 'bg-gray-100 text-gray-800';
      case 'basic': return 'bg-blue-100 text-blue-800';
      case 'premium': return 'bg-green-100 text-green-800';
      case 'premium_plus': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTierLimits = (tier: string) => {
    switch (tier) {
      case 'free': return { matches: 3, collabs: 1, exports: 0 };
      case 'basic': return { matches: -1, collabs: 3, exports: 1 };
      case 'premium': return { matches: -1, collabs: -1, exports: -1 };
      case 'premium_plus': return { matches: -1, collabs: -1, exports: -1 };
      default: return { matches: 0, collabs: 0, exports: 0 };
    }
  };

  const limits = getTierLimits(user.tier);

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <HandThumbUpIcon className="h-8 w-8 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">New Matches</p>
              <p className="text-2xl font-semibold text-gray-900">{matches.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <UsersIcon className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Active Collabs</p>
              <p className="text-2xl font-semibold text-gray-900">{collaborations.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <CurrencyDollarIcon className="h-8 w-8 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Earnings from Shares</p>
              <p className="text-2xl font-semibold text-gray-900">+$150</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <ArrowTrendingUpIcon className="h-8 w-8 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Growth Rate</p>
              <p className="text-2xl font-semibold text-gray-900">+23%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tier Status */}
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium text-gray-900">Current Plan</h3>
            <p className="text-sm text-gray-500">
              {user.tier === 'free' ? 'Free Tier' : `${user.tier.charAt(0).toUpperCase() + user.tier.slice(1)} Plan`}
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTierColor(user.tier)}`}>
              {user.tier.toUpperCase()}
            </span>
            {user.tier === 'free' && (
              <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700">
                Upgrade Now
              </button>
            )}
          </div>
        </div>

        {/* Tier Limits */}
        {user.tier === 'free' && (
          <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <div className="flex items-center">
              <ExclamationTriangleIcon className="h-5 w-5 text-amber-600 mr-2" />
              <div>
                <p className="text-sm font-medium text-amber-800">Free Tier Limits</p>
                <p className="text-sm text-amber-700">
                  {limits.matches} matches this month • {limits.collabs} active collab • Upgrade for unlimited access
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Recent Activity */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h3>
        <div className="space-y-4">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="h-2 w-2 bg-green-400 rounded-full"></div>
            </div>
            <div className="ml-3">
              <p className="text-sm text-gray-900">New match with Sarah Chen (Sustainability)</p>
              <p className="text-xs text-gray-500">2 hours ago</p>
            </div>
          </div>
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="h-2 w-2 bg-blue-400 rounded-full"></div>
            </div>
            <div className="ml-3">
              <p className="text-sm text-gray-900">Collaboration started with Marcus Johnson</p>
              <p className="text-xs text-gray-500">1 day ago</p>
            </div>
          </div>
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="h-2 w-2 bg-yellow-400 rounded-full"></div>
            </div>
            <div className="ml-3">
              <p className="text-sm text-gray-900">Revenue share payment received: $75</p>
              <p className="text-xs text-gray-500">3 days ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderMatches = () => (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Discover Matches</h2>
        <p className="text-gray-600">Find creators who align with your goals and values</p>
      </div>
      <MatchesFeed 
        user={user} 
        onMatchAccept={handleMatchAccept}
        onMatchReject={handleMatchReject}
      />
    </div>
  );

  const renderCollabs = () => (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Active Collaborations</h2>
        <p className="text-gray-600">Manage your ongoing partnerships</p>
      </div>
      
      {acceptedMatches.length === 0 ? (
        <div className="text-center py-12">
          <UsersIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No active collaborations</h3>
          <p className="mt-1 text-sm text-gray-500">
            Start by accepting some matches to begin collaborating.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {acceptedMatches.map((match) => (
            <div key={match.id} className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-400 to-green-400 flex items-center justify-center">
                    <span className="text-white font-medium">
                      {match.creator.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">{match.creator.name}</h3>
                    <p className="text-sm text-gray-500 capitalize">{match.creator.niche} • Planning Phase</p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button className="px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100">
                    Schedule Call
                  </button>
                  <button className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-50 rounded-md hover:bg-gray-100">
                    Draft Split
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderRevenue = () => (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Revenue & Affiliate Tracking</h2>
        <p className="text-gray-600">Track your earnings from collaborations</p>
      </div>
      
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Earnings Overview</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Partner
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Deal Terms
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tracked Sales
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  My Share
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  Sarah Chen
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  60/40 Split
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  $250
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  $100
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  Marcus Johnson
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  50/50 Split
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  $100
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  $50
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Tab Navigation */}
      <div className="border-b border-gray-200 mb-8">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'overview', name: 'Overview', icon: ChartBarIcon },
            { id: 'matches', name: 'Matches', icon: HandThumbUpIcon },
            { id: 'collabs', name: 'Collabs', icon: UsersIcon },
            { id: 'revenue', name: 'Revenue', icon: CurrencyDollarIcon },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as 'overview' | 'matches' | 'collabs' | 'revenue')}
              className={`${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm flex items-center`}
            >
              <tab.icon className="h-5 w-5 mr-2" />
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && renderOverview()}
      {activeTab === 'matches' && renderMatches()}
      {activeTab === 'collabs' && renderCollabs()}
      {activeTab === 'revenue' && renderRevenue()}
    </div>
  );
}
