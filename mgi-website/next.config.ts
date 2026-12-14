import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Thumbnails uploaded in /admin go through a server action.
  experimental: { serverActions: { bodySizeLimit: '5mb' } },
  // The site lives under /ka (default) and /en.
  async redirects() {
    return [
      { source: '/', destination: '/ka', permanent: false },
      // The admin lives at /admin; forward /ka/admin and /en/admin there too.
      { source: '/:lang(ka|en)/admin', destination: '/admin', permanent: false },
      // Personal contact cards: mgi.ge/ilia opens the Georgian card.
      { source: '/:person(ilia)', destination: '/ka/:person', permanent: false },
    ];
  },
};

export default nextConfig;
