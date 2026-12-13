import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // The site lives under /ka (default) and /en.
  async redirects() {
    return [
      { source: '/', destination: '/ka', permanent: false },
      // The admin lives at /admin; forward /ka/admin and /en/admin there too.
      { source: '/:lang(ka|en)/admin', destination: '/admin', permanent: false },
    ];
  },
};

export default nextConfig;
