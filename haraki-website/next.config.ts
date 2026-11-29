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
};

export default nextConfig;
