import 'next-auth';
import 'next-auth/jwt';

declare module 'next-auth' {
  interface Session {
    user?: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      role?: string | null;
      fairnessScore?: number | null;
      tier?: string | null;
    };
  }

  interface User {
    fairnessScore?: number | null;
    subscriptionTier?: string | null;
    role?: string | null;
    hashedPassword?: string | null;
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    role?: string | null;
    fairnessScore?: number | null;
    tier?: string | null;
  }
}
