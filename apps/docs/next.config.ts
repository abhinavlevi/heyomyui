import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Without this, a server component that imports one component ships them all.
  // Production only: in development Next.js remembers the list of exports, and misses new components.
  experimental: {
    optimizePackageImports:
      process.env.NODE_ENV === 'production' ? ['@heyomyui/ui', '@heyomyui/hooks'] : [],
  },
  // Pages read the example sources, so a deployed server needs them too.
  outputFileTracingIncludes: { '/**': ['./src/examples/**'] },
  transpilePackages: ['@heyomyui/ui', '@heyomyui/themes', '@heyomyui/hooks'],
};

export default nextConfig;
