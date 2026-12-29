import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Without this, a server component that imports one component ships them all.
  experimental: { optimizePackageImports: ['@heyomyui/ui', '@heyomyui/hooks'] },
  // Pages read the example sources, so a deployed server needs them too.
  outputFileTracingIncludes: { '/**': ['./src/examples/**'] },
  transpilePackages: ['@heyomyui/ui', '@heyomyui/themes', '@heyomyui/hooks'],
};

export default nextConfig;
