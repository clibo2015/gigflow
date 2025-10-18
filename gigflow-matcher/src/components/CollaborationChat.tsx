'use client';

import { useState, useEffect, useRef } from 'react';
import { 
  PaperAirplaneIcon, 
  DocumentTextIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import { CreatorProfile, Match } from '@/lib/whop';

interface Message {
  id: string;
  sender: string;
  content: string;
  timestamp: Date;
  type: 'text' | 'system' | 'template';
}

interface CollaborationChatProps {
  match: Match;
  user: CreatorProfile;
}

const TEMPLATES = [
  {
    id: 'asymmetric-shoutout',
    name: 'Asymmetric Shoutout Swap',
    content: 'Hey! I\'d love to do a shoutout swap. I can feature you in my next post to my {userAudience}K audience, and you could mention me to your {partnerAudience}K followers. Fair deal?',
    fairnessClause: 'Include reciprocal value?'
  },
  {
    id: 'cross-promo-bundle',
    name: 'Cross-Promo Bundle',
    content: 'Let\'s create a cross-promo bundle! We could both promote each other\'s products/services for a week. Equal airtime and effort from both sides.',
    fairnessClause: 'Auto-suggest equal airtime'
  },
  {
    id: 'co-host-event',
    name: 'Co-host Event',
    content: 'Want to co-host a live event or space? We could discuss {topic} and cross-promote to both our audiences. Great way to reach new people!',
    fairnessClause: 'Equal speaking time'
  }
];

export default function CollaborationChat({ match, user }: CollaborationChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [showTemplates, setShowTemplates] = useState(false);
  const [showDealMaker, setShowDealMaker] = useState(false);
  const [dealTerms, setDealTerms] = useState({
    revenueSplit: [50, 50],
    affiliatePercentage: 10,
    flatFee: 0,
    terms: ''
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize with welcome messages
    const welcomeMessages: Message[] = [
      {
        id: '1',
        sender: 'system',
        content: `Hey ${user.name}! Excited for growth? Start with a template—fair play ensured.`,
        timestamp: new Date(),
        type: 'system'
      },
      {
        id: '2',
        sender: 'system',
        content: 'Tip: Suggest mutual promos to keep it balanced.',
        timestamp: new Date(),
        type: 'system'
      }
    ];
    setMessages(welcomeMessages);
  }, [user.name]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const message: Message = {
      id: Date.now().toString(),
      sender: user.name,
      content: newMessage,
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, message]);
    setNewMessage('');
  };

  const handleTemplateSelect = (template: typeof TEMPLATES[0]) => {
    const personalizedContent = template.content
      .replace('{userAudience}', Math.round(user.audienceSize / 1000).toString())
      .replace('{partnerAudience}', Math.round(match.creator.audienceSize / 1000).toString())
      .replace('{topic}', `${user.niche} and ${match.creator.niche}`);

    const message: Message = {
      id: Date.now().toString(),
      sender: user.name,
      content: personalizedContent,
      timestamp: new Date(),
      type: 'template'
    };

    setMessages(prev => [...prev, message]);
    setShowTemplates(false);
  };

  const calculateMutualBenefitScore = () => {
    const userBenefit = match.creator.audienceSize / user.audienceSize;
    const partnerBenefit = user.audienceSize / match.creator.audienceSize;
    const balance = Math.min(userBenefit, partnerBenefit) / Math.max(userBenefit, partnerBenefit);
    return Math.round(balance * 100);
  };

  const mutualBenefitScore = calculateMutualBenefitScore();

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-400 to-green-400 flex items-center justify-center">
              <span className="text-white font-medium">
                {match.creator.name.split(' ').map(n => n[0]).join('')}
              </span>
            </div>
            <div>
              <h2 className="text-lg font-medium text-gray-900">{match.creator.name}</h2>
              <p className="text-sm text-gray-500 capitalize">{match.creator.niche} • {Math.round(match.creator.audienceSize / 1000)}K followers</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${
              mutualBenefitScore >= 70 ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'
            }`}>
              {mutualBenefitScore}% Mutual Benefit
            </span>
            <button
              onClick={() => setShowDealMaker(true)}
              className="px-3 py-1 text-sm font-medium text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100"
            >
              Deal Maker
            </button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === user.name ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                message.type === 'system'
                  ? 'bg-blue-50 text-blue-800 text-sm'
                  : message.sender === user.name
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-900'
              }`}
            >
              {message.type === 'template' && (
                <div className="flex items-center mb-1">
                  <DocumentTextIcon className="h-4 w-4 mr-1" />
                  <span className="text-xs font-medium">Template</span>
                </div>
              )}
              <p className="text-sm">{message.content}</p>
              <p className="text-xs opacity-75 mt-1">
                {message.timestamp.toLocaleTimeString()}
              </p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Fairness Warning */}
      {mutualBenefitScore < 70 && (
        <div className="mx-4 mb-2 p-3 bg-amber-50 border border-amber-200 rounded-lg">
          <div className="flex items-center">
            <ExclamationTriangleIcon className="h-4 w-4 text-amber-600 mr-2" />
            <span className="text-sm text-amber-800">
              This deal favors one side. Consider adjusting terms for better balance.
            </span>
          </div>
        </div>
      )}

      {/* Message Input */}
      <div className="bg-white border-t border-gray-200 p-4">
        <div className="flex space-x-2">
          <button
            onClick={() => setShowTemplates(true)}
            className="px-3 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200"
          >
            Templates
          </button>
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Type your message..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleSendMessage}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            <PaperAirplaneIcon className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Templates Modal */}
      {showTemplates && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full">
            <div className="p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Choose a Template</h3>
              <div className="space-y-3">
                {TEMPLATES.map((template) => (
                  <div key={template.id} className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-medium text-gray-900 mb-2">{template.name}</h4>
                    <p className="text-sm text-gray-600 mb-3">{template.content}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded">
                        {template.fairnessClause}
                      </span>
                      <button
                        onClick={() => handleTemplateSelect(template)}
                        className="px-3 py-1 text-sm font-medium text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100"
                      >
                        Use Template
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setShowTemplates(false)}
                className="mt-4 w-full px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Deal Maker Modal */}
      {showDealMaker && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full">
            <div className="p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Deal Maker</h3>
              
              <div className="space-y-6">
                {/* Revenue Split */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Revenue Split ({dealTerms.revenueSplit[0]}% / {dealTerms.revenueSplit[1]}%)
                  </label>
                  <div className="flex items-center space-x-4">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={dealTerms.revenueSplit[0]}
                      onChange={(e) => {
                        const value = parseInt(e.target.value);
                        setDealTerms(prev => ({
                          ...prev,
                          revenueSplit: [value, 100 - value]
                        }));
                      }}
                      className="flex-1"
                    />
                    <span className="text-sm text-gray-500">Adjust split</span>
                  </div>
                </div>

                {/* Affiliate Percentage */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Affiliate Percentage: {dealTerms.affiliatePercentage}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="50"
                    value={dealTerms.affiliatePercentage}
                    onChange={(e) => setDealTerms(prev => ({
                      ...prev,
                      affiliatePercentage: parseInt(e.target.value)
                    }))}
                    className="w-full"
                  />
                </div>

                {/* Flat Fee */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Flat Fee (optional)
                  </label>
                  <input
                    type="number"
                    value={dealTerms.flatFee}
                    onChange={(e) => setDealTerms(prev => ({
                      ...prev,
                      flatFee: parseInt(e.target.value) || 0
                    }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="0"
                  />
                </div>

                {/* Terms */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Terms
                  </label>
                  <textarea
                    value={dealTerms.terms}
                    onChange={(e) => setDealTerms(prev => ({
                      ...prev,
                      terms: e.target.value
                    }))}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="We agree to [split] on sales from [campaign] tracked via [UTM], with fairness clause: Equal effort or renegotiate."
                  />
                </div>

                {/* Mutual Benefit Score */}
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Mutual Benefit Score</span>
                    <span className={`text-lg font-bold ${
                      mutualBenefitScore >= 70 ? 'text-green-600' : 'text-amber-600'
                    }`}>
                      {mutualBenefitScore}%
                    </span>
                  </div>
                  {mutualBenefitScore < 70 && (
                    <p className="text-sm text-amber-600 mt-1">
                      Consider adjusting terms for better balance
                    </p>
                  )}
                </div>
              </div>

              <div className="flex space-x-4 mt-6">
                <button
                  onClick={() => setShowDealMaker(false)}
                  className="flex-1 px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    // In a real app, this would save the deal and generate a contract
                    console.log('Deal created:', dealTerms);
                    setShowDealMaker(false);
                  }}
                  className="flex-1 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
                >
                  Create Deal
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
