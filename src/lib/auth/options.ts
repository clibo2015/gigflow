import type { NextAuthOptions } from 'next-auth';
import Google from 'next-auth/providers/google';
import Twitter from 'next-auth/providers/twitter';
import Credentials from 'next-auth/providers/credentials';
import type { OAuthConfig } from 'next-auth/providers';
import { PrismaAdapter } from '@auth/prisma-adapter';
import prisma from '@/lib/prisma';
import { verifyPassword } from '@/lib/auth/password';
import type { User } from '@prisma/client';

interface WhopProfile {
  id: string;
  username?: string;
  email?: string;
  avatar_url?: string;
  display_name?: string;
}

const whopProvider = (): OAuthConfig<WhopProfile> => ({
  id: 'whop',
  name: 'Whop',
  type: 'oauth',
  version: '2.0',
  clientId: process.env.WHOP_CLIENT_ID ?? '',
  clientSecret: process.env.WHOP_CLIENT_SECRET ?? '',
  authorization: {
    url: 'https://whop.com/oauth/authorize',
    params: { scope: 'identity email' }
  },
  token: 'https://api.whop.com/oauth/token',
  userinfo: 'https://api.whop.com/v1/me',
  profile: (profile) => ({
    id: profile.id,
    name: profile.display_name ?? profile.username ?? 'Whop Creator',
    email: profile.email,
    image: profile.avatar_url
  })
});

async function ensureCreatorProfile(user: User) {
  const existing = await prisma.creatorProfile.findUnique({
    where: { userId: user.id }
  });

  if (!existing) {
    await prisma.creatorProfile.create({
      data: {
        userId: user.id,
        handle: user.name?.toLowerCase().replace(/[^a-z0-9]/g, '')?.slice(0, 24) ?? `creator-${user.id.slice(0, 6)}`,
        audienceSize: 0,
        primaryNiche: 'generalist',
        collaborationPreferences: {
          preferredFormats: [],
          monetization: 'flexible'
        }
      }
    });
  }
}

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  session: {
    strategy: 'jwt'
  },
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID ?? '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? ''
    }),
    Twitter({
      clientId: process.env.TWITTER_CLIENT_ID ?? '',
      clientSecret: process.env.TWITTER_CLIENT_SECRET ?? ''
    }),
    whopProvider(),
    Credentials({
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      authorize: async (credentials) => {
        if (!credentials?.email || !credentials.password) {
          return null;
        }

        const user = await prisma.user.findUnique({
          where: { email: credentials.email }
        });

        if (!user) {
          return null;
        }

        const valid = await verifyPassword(credentials.password, user.hashedPassword);
        if (!valid) {
          return null;
        }

        return user;
      }
    })
  ],
  callbacks: {
    session: async ({ session, token }) => {
      if (session.user && token.sub) {
        session.user.id = token.sub;
        session.user.role = token.role as string | undefined;
        session.user.fairnessScore = token.fairnessScore as number | undefined;
        session.user.tier = token.tier as string | undefined;
      }

      return session;
    },
    jwt: async ({ token, user }) => {
      if (user) {
        token.role = (user as User).role ?? 'creator';
        token.fairnessScore = (user as User).fairnessScore ?? 0.5;
        token.tier = (user as User).subscriptionTier ?? 'free';
      }

      if (token.sub) {
        const refreshed = await prisma.user.findUnique({ where: { id: token.sub } });
        if (refreshed) {
          token.role = refreshed.role;
          token.fairnessScore = refreshed.fairnessScore;
          token.tier = refreshed.subscriptionTier;
        }
      }

      return token;
    },
    signIn: async ({ user }) => {
      await ensureCreatorProfile(user as User);
      return true;
    }
  },
  events: {
    createUser: async ({ user }) => {
      await prisma.auditLog.create({
        data: {
          userId: user.id,
          action: 'USER_CREATED',
          metadata: {
            source: 'auth',
            strategy: user.email ? 'credentials-or-oauth' : 'oauth'
          }
        }
      });
    }
  },
  pages: {
    signIn: '/sign-in'
  }
};
