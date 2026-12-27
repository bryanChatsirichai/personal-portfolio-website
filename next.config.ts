import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Start every `next dev` from scratch. The cache Next.js keeps between runs
    // can go stale and send the page into an endless reload loop.
    turbopackFileSystemCacheForDev: false,
  },
};

export default nextConfig;
