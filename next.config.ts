// next.config.ts
import type { NextConfig } from "next";
import withPWA from "next-pwa";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  reactStrictMode: true,
  // These options are now default in Next.js 15 and can be removed
  // swcMinify: true,
  // optimizeFonts: true,
};

// Use require to avoid type conflicts with next-pwa
const pwaConfig = withPWA({
  dest: "public",
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === "development",
});

// export default nextConfig
export default pwaConfig