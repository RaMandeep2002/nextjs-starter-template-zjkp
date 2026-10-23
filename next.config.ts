import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "personal123-development.zohostratus.in",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;