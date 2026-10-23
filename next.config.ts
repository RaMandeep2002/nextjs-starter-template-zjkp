import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "personal1234-development.zohostratus.in",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;