# GigFlow Matcher

GigFlow Matcher is a fairness-first collaboration platform for content creators. It blends hybrid authentication, AI-powered matchmaking, collaboration workspaces, and continuous fairness analytics inside a single Next.js application.

## Key capabilities

- **Hybrid authentication** with Google, Twitter, Whop OAuth, and email/password using NextAuth.
- **Creator onboarding** that captures audience data, niches, growth goals, and fairness preferences via Prisma-backed profiles.
- **AI-assisted matchmaking** that scores compatibility, diversity amplification, and fairness guardrails for every recommendation.
- **Collaboration rooms** housing negotiation threads, shared analytics, and success metrics.
- **Ethics tooling** including fairness telemetry, bias reporting workflows, and monitoring alerts.
- **Operational analytics** summarising collaboration distribution and platform health signals.

## Tech stack

- **Frontend:** Next.js 15 (App Router), React 19 RC, Tailwind CSS, Framer Motion, React Query.
- **Backend:** NextAuth, Prisma ORM, MySQL (configurable via `DATABASE_URL`), Zod validation.
- **Infrastructure:** Ready for containerisation with environment-driven configuration.

## Getting started

1. Install dependencies:

   ```bash
   pnpm install
   # or
   npm install
   ```

2. Create an `.env` file based on the following template:

   ```bash
   DATABASE_URL="mysql://user:password@localhost:3306/gigflow"
   NEXTAUTH_SECRET="generate-a-long-secret"
   NEXTAUTH_URL="http://localhost:3000"

   GOOGLE_CLIENT_ID=""
   GOOGLE_CLIENT_SECRET=""
   TWITTER_CLIENT_ID=""
   TWITTER_CLIENT_SECRET=""
   WHOP_CLIENT_ID=""
   WHOP_CLIENT_SECRET=""
   ```

3. Generate the Prisma client and apply the schema:

   ```bash
   npx prisma migrate dev
   ```

4. Seed the database with demo creators:

   ```bash
   npx prisma db seed
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the production bundle |
| `npm run start` | Start the production server |
| `npm run lint` | Run linting via Next.js ESLint config |
| `npm run prisma:generate` | Generate Prisma client |
| `npm run prisma:migrate` | Run Prisma migrations |
| `npm run prisma:seed` | Seed the database with demo data |

## Project structure

```
src/
  app/
    (marketing)/    # Landing + auth
    (dashboard)/    # Authenticated workspace
    api/            # REST endpoints for matches, profiles, fairness, etc.
  components/       # Reusable UI building blocks
  lib/              # Prisma client, auth config, matching engine, validators
prisma/
  schema.prisma     # Database models
  seed.ts           # Demo dataset
```

## Fairness & ethics

- Every match records a fairness snapshot containing guardrails, diversity boosts, and bias risk telemetry.
- Bias escalations flow through `/api/reports/bias` and appear in the dashboard for rapid triage.
- Monitoring logs highlight real-time alerts such as asymmetry spikes or credit rebalances.

## License

GigFlow Matcher is released under the MIT License. See [LICENSE](./LICENSE) for details.
