import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The combined guide was split into separate Spain and Portugal pages (Dec 2026)
      {
        source: "/guides/moving-back-to-uk-from-spain-portugal",
        destination: "/guides/moving-back-to-uk-from-spain",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
