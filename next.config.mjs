/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    serverActions: {
      allowedOrigins: [process.env.NEXTAUTH_URL ?? 'http://localhost:3000']
    },
    turbo: {
      resolveAlias: {
        '@': './src'
      }
    }
  }
};

export default nextConfig;
