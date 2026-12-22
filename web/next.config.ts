import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    // Local `next dev` does not apply Vercel cleanUrls. Keep prototype paths working.
    return [
      { source: "/about", destination: "/about.html" },
      { source: "/mission", destination: "/mission.html" },
      { source: "/buyers", destination: "/buyers.html" },
      { source: "/sellers", destination: "/sellers.html" },
      { source: "/home-value", destination: "/home-value.html" },
      { source: "/contact", destination: "/contact.html" },
      { source: "/listings", destination: "/listings.html" },
      { source: "/mls-search", destination: "/mls-search.html" },
      { source: "/91311/home-value", destination: "/91311-home-value.html" },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1600, 1920],
    imageSizes: [48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "d8j0ntlcm91z4.cloudfront.net",
      },
    ],
  },
};

export default nextConfig;
