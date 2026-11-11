import type { NextConfig } from "next";

const nextConfig: NextConfig = {
   allowedDevOrigins: ['c245-2404-7c80-5f-c6bc-f4f8-8afc-ba70-fa3d.ngrok-free.app'],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "personal1234-development.zohostratus.in",
        pathname: "/**",
      },
       {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

export default nextConfig;