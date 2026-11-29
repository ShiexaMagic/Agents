import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components is intentionally left off: every page is static content
  // generated at build time (with hourly ISR for date-driven pages), which keeps
  // the setup simple for the client. See README → "Architecture notes".
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  poweredByHeader: false,
  images: {
    // Media uploaded through the admin: local disk (/cms-api/media/...) or Vercel Blob in production.
    remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }],
  },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
