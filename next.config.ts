import type { NextConfig } from 'next';

// On Vercel, use serverless output (default) — no standalone needed.
// Keep standalone only if deploying as a container on a custom platform.
const nextConfig: NextConfig = {
  typedRoutes: true,
  // output: 'standalone',
};

export default nextConfig;
