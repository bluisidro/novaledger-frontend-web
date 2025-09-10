import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
     {
        protocol: "https",
        hostname: "cdn-icons-png.flaticon.com", // Add Flaticon domain
      },
      {
        protocol: "https",
        hostname: "**.flaticon.com", // Wildcard for all Flaticon subdomains
      },
      {
        protocol: "https",
        hostname: "**.freepik.com", // Wildcard for Freepik subdomains
      },
    ],
  },
  reactStrictMode: true,
};

// Use require to avoid type conflicts with next-pwa
const withPWA = require('next-pwa')({
  dest: 'public',
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === 'development',
});

export default withPWA(nextConfig);