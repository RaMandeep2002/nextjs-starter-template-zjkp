import type { NextConfig } from "next";

const nextConfig: NextConfig = {
   allowedDevOrigins: ['c5e0-2404-7c80-5d-5747-f06c-20f7-91e6-1158.ngrok-free.app'],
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