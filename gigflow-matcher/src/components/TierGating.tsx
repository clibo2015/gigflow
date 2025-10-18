'use client';

import { useState } from 'react';
import { CheckIcon, XMarkIcon, StarIcon } from '@heroicons/react/24/outline';

interface TierGatingProps {
  currentTier: string;
  requiredTier: string;
  feature: string;
  onUpgrade: () => void;
}

const TIER_LEVELS = {
  free: 0,
  basic: 1,
  premium: 2,
  premium_plus: 3
};

const TIER_FEATURES = {
  free: {
    name: 'Free',
    price: '$0',
    period: '/month',
    features: [
      '3 matches per month',
      '1 active collaboration',
      'Basic profile setup',
      'View-only dashboard'
    ],
    limitations: [
      'No chat access',
      'No revenue tracking',
      'No custom templates'
    ]
  },
  basic: {
    name: 'Basic',
    price: '$5',
    period: '/month',
    features: [
      'Unlimited matches',
      '3 active collaborations',
      'Basic chat access',
      '1 cross-promo export/month',
      'Simple revenue previews'
    ],
    limitations: [
      'Similar tiers only',
      'No e-signature',
      'Basic analytics'
    ]
  },
  premium: {
    name: 'Premium',
    price: '$9',
    period: '/month',
    features: [
      'Everything in Basic',
      'Unlimited collaborations',
      'Full chat & templates',
      'One-click social shares',
      'Revenue negotiator',
      'E-signature integration',
      'Advanced analytics'
    ],
    limitations: []
  },
  premium_plus: {
    name: 'Premium+',
    price: '$15',
    period: '/month',
    features: [
      'Everything in Premium',
      'Priority matching',
      'Vet badges & lounges',
      'Group collaborations',
      'Custom templates',
      'Advanced ROI forecasts',
      'Dispute resolution'
    ],
    limitations: []
  }
};

export default function TierGating({ currentTier, requiredTier, feature, onUpgrade }: TierGatingProps) {
  const [showPricing, setShowPricing] = useState(false);

  const currentLevel = TIER_LEVELS[currentTier as keyof typeof TIER_LEVELS] || 0;
  const requiredLevel = TIER_LEVELS[requiredTier as keyof typeof TIER_LEVELS] || 0;

  const canAccess = currentLevel >= requiredLevel;

  if (canAccess) {
    return null; // Don't show gating if user has access
  }

  // const getTierColor = (tier: string) => {
  //   switch (tier) {
  //     case 'free': return 'bg-gray-100 text-gray-800';
  //     case 'basic': return 'bg-blue-100 text-blue-800';
  //     case 'premium': return 'bg-green-100 text-green-800';
  //     case 'premium_plus': return 'bg-purple-100 text-purple-800';
  //     default: return 'bg-gray-100 text-gray-800';
  //   }
  // };

  const getTierGradient = (tier: string) => {
    switch (tier) {
      case 'free': return 'from-gray-400 to-gray-600';
      case 'basic': return 'from-blue-400 to-blue-600';
      case 'premium': return 'from-green-400 to-green-600';
      case 'premium_plus': return 'from-purple-400 to-purple-600';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  return (
    <>
      {/* Gating Modal */}
      <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">Upgrade Required</h3>
              <button
                onClick={() => setShowPricing(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>
            
            <div className="text-center mb-6">
              <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r ${getTierGradient(requiredTier)}`}>
                <StarIcon className="h-8 w-8 text-white" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-gray-900">
                {feature} requires {TIER_FEATURES[requiredTier as keyof typeof TIER_FEATURES]?.name} plan
              </h2>
              <p className="mt-2 text-gray-600">
                Unlock this feature and many more with an upgrade
              </p>
            </div>

            <div className="space-y-4">
              <button
                onClick={() => setShowPricing(true)}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
              >
                View Pricing Plans
              </button>
              <button
                onClick={onUpgrade}
                className="w-full flex justify-center py-3 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
              >
                Upgrade Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Modal */}
      {showPricing && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Choose Your Plan</h3>
                <button
                  onClick={() => setShowPricing(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {Object.entries(TIER_FEATURES).map(([tier, plan]) => {
                  const isCurrentTier = tier === currentTier;
                  const isRecommended = tier === 'premium';
                  
                  return (
                    <div
                      key={tier}
                      className={`relative rounded-lg border-2 p-6 ${
                        isCurrentTier
                          ? 'border-blue-500 bg-blue-50'
                          : isRecommended
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200'
                      }`}
                    >
                      {isRecommended && (
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                          <span className="bg-green-500 text-white text-xs font-medium px-3 py-1 rounded-full">
                            Recommended
                          </span>
                        </div>
                      )}
                      
                      {isCurrentTier && (
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                          <span className="bg-blue-500 text-white text-xs font-medium px-3 py-1 rounded-full">
                            Current Plan
                          </span>
                        </div>
                      )}

                      <div className="text-center">
                        <h3 className="text-lg font-medium text-gray-900">{plan.name}</h3>
                        <div className="mt-4">
                          <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                          <span className="text-gray-500">{plan.period}</span>
                        </div>
                      </div>

                      <div className="mt-6">
                        <ul className="space-y-3">
                          {plan.features.map((feature, index) => (
                            <li key={index} className="flex items-start">
                              <CheckIcon className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-600">{feature}</span>
                            </li>
                          ))}
                          {plan.limitations.map((limitation, index) => (
                            <li key={index} className="flex items-start">
                              <XMarkIcon className="h-5 w-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-500">{limitation}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6">
                        {isCurrentTier ? (
                          <button
                            disabled
                            className="w-full py-2 px-4 border border-gray-300 rounded-md text-sm font-medium text-gray-500 bg-gray-100 cursor-not-allowed"
                          >
                            Current Plan
                          </button>
                        ) : (
                          <button
                            onClick={() => {
                              onUpgrade();
                              setShowPricing(false);
                            }}
                            className={`w-full py-2 px-4 rounded-md text-sm font-medium ${
                              isRecommended
                                ? 'bg-green-600 text-white hover:bg-green-700'
                                : 'bg-blue-600 text-white hover:bg-blue-700'
                            }`}
                          >
                            {tier === 'free' ? 'Get Started' : 'Upgrade'}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 text-center">
                <p className="text-sm text-gray-500">
                  All plans include 7-day free trial • Cancel anytime • 20% revenue share on premium upsells
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
