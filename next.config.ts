import type { NextConfig } from "next";

const nextConfig: NextConfig = {
   allowedDevOrigins: ['c245-2404-7c80-5f-c6bc-f4f8-8afc-ba70-fa3d.ngrok-free.app'],
  images: {
    // Slate can't run the built-in optimizer on files in public/, so URLs
    // are built by our own loader (see the file for details).
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    // AVIF first (smallest), WebP fallback for older browsers.
    formats: ["image/avif", "image/webp"],
    // Optimised images are immutable per URL: cache them for 30 days.
    minimumCacheTTL: 60 * 60 * 24 * 30,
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