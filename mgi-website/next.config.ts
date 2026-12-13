import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // The site lives under /ka (default) and /en.
  async redirects() {
    return [{ source: '/', destination: '/ka', permanent: false }];
  },
};

export default nextConfig;
