import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/collabrations",
        destination: "/collaborations",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
