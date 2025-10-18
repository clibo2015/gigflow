# GigFlow Matcher

An all-in-one platform connecting Whop creators for cross-niche networking, idea sharing, affiliate referrals, revenue splits, and joint campaigns. Built with fairness and equity at its core.

## 🚀 Features

### Core Functionality
- **AI-Powered Matching**: Smart algorithm that matches creators based on shared goals and audience asymmetry
- **Fairness-First Design**: Built-in mechanisms to prevent bias and ensure equitable opportunities
- **4-Tier Monetization**: Free, Basic ($5), Premium ($9), and Premium+ ($15) tiers
- **Cross-Niche Collaboration**: Connect creators across different niches for mutual growth
- **Revenue Tracking**: Built-in affiliate tracking and revenue split management
- **Real-time Chat**: Collaboration tools with templates and deal negotiation

### Fairness & Equity Features
- **Niche Diversity Weights**: Boosts underrepresented niches (sustainability, art, poetry)
- **Audience Asymmetry Management**: Prevents one-sided deals with fairness penalties
- **Mutual Benefit Scoring**: Ensures balanced collaborations
- **Diversity Quotas**: 30% cross-niche minimum in match suggestions
- **Equity Mediator Tools**: Built-in templates for fair negotiations

### Whop Integration
- **OAuth Authentication**: Seamless login with Whop accounts
- **Membership Gating**: Dynamic feature access based on subscription tier
- **Revenue Tracking**: Integration with Whop's affiliate system
- **Profile Sync**: Automatic creator profile data from Whop

## 🛠 Tech Stack

- **Frontend**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Heroicons
- **Whop Integration**: @whop/sdk
- **State Management**: React hooks
- **Deployment**: Vercel-ready

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Whop account with API credentials

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd gigflow-matcher
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

4. Add your Whop credentials to `.env.local`:
```env
WHOP_API_KEY=your_api_key
NEXT_PUBLIC_WHOP_APP_ID=your_app_id
NEXT_PUBLIC_WHOP_AGENT_USER_ID=your_agent_user_id
NEXT_PUBLIC_WHOP_COMPANY_ID=your_company_id
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📱 Usage

### For Creators

1. **Onboarding**: Complete the 3-step profile setup
2. **Discover Matches**: Swipe through AI-curated creator matches
3. **Collaborate**: Use built-in templates and deal negotiation tools
4. **Track Revenue**: Monitor earnings from collaborations
5. **Upgrade**: Access premium features as you grow

### For Store Owners

1. **Install App**: Add GigFlow to your Whop store
2. **Configure Tiers**: Set up your pricing structure
3. **Monitor Usage**: Track creator engagement and revenue
4. **Support Growth**: Help creators find meaningful collaborations

## 🎯 Matching Algorithm

The matching algorithm considers multiple factors:

- **Goal Similarity (40%)**: Keyword matching on creator goals
- **Niche Compatibility (30%)**: Cross-niche synergy scoring
- **Audience Asymmetry (30%)**: Optimal 2x-10x audience difference
- **Fairness Adjustments**: Boosts for underrepresented niches
- **Mutual Benefit**: Penalizes one-sided deals

### Fairness Features

- **Niche Weights**: Sustainability (+15%), Art (+12%), Poetry (+18%)
- **Audience Penalties**: 20% penalty for >5x asymmetry
- **Diversity Quotas**: 30% cross-niche minimum
- **Small Creator Boost**: +10% score for <10K followers

## 💰 Pricing Tiers

### Free Tier ($0/month)
- 3 matches per month
- 1 active collaboration
- Basic profile setup
- View-only dashboard

### Basic Tier ($5/month)
- Unlimited matches
- 3 active collaborations
- Basic chat access
- 1 cross-promo export/month
- Simple revenue previews

### Premium Tier ($9/month)
- Everything in Basic
- Unlimited collaborations
- Full chat & templates
- One-click social shares
- Revenue negotiator
- E-signature integration
- Advanced analytics

### Premium+ Tier ($15/month)
- Everything in Premium
- Priority matching
- Vet badges & lounges
- Group collaborations
- Custom templates
- Advanced ROI forecasts
- Dispute resolution

## 🔧 Development

### Project Structure
```
src/
├── app/                 # Next.js app directory
├── components/          # React components
│   ├── Dashboard.tsx
│   ├── MatchesFeed.tsx
│   ├── OnboardingWizard.tsx
│   ├── CollaborationChat.tsx
│   └── TierGating.tsx
├── lib/                 # Utility libraries
│   ├── whop.ts         # Whop SDK integration
│   └── matching.ts     # Matching algorithm
└── types/              # TypeScript types
```

### Key Components

- **OnboardingWizard**: 3-step creator profile setup
- **MatchesFeed**: Tinder-style swipe interface for matches
- **CollaborationChat**: Real-time chat with templates and deal negotiation
- **TierGating**: Dynamic feature access based on subscription
- **Dashboard**: Main hub with overview, matches, collabs, and revenue

### Adding New Features

1. Create component in `src/components/`
2. Add types to `src/lib/whop.ts`
3. Update matching algorithm in `src/lib/matching.ts`
4. Add tier gating if needed
5. Test with different user tiers

## 🚀 Deployment

### Vercel Deployment

1. Push to GitHub repository
2. Connect to Vercel
3. Add environment variables
4. Deploy automatically

### Environment Variables for Production

```env
WHOP_API_KEY=your_production_api_key
NEXT_PUBLIC_WHOP_APP_ID=your_production_app_id
NEXT_PUBLIC_WHOP_AGENT_USER_ID=your_production_agent_user_id
NEXT_PUBLIC_WHOP_COMPANY_ID=your_production_company_id
NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support, email support@gigflow.com or join our Discord community.

## 🎯 Roadmap

- [ ] Real-time notifications
- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] Integration with more social platforms
- [ ] AI-powered content suggestions
- [ ] Group collaboration tools
- [ ] Dispute resolution system
- [ ] Advanced revenue forecasting

---

Built with ❤️ for creators, by creators. Let's grow together, fairly.
