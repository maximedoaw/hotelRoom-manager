import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "*.convex.cloud", pathname: "/**" },
      { protocol: "https", hostname: "*.convex.site", pathname: "/**" },
    ],
  },
};

export default nextConfig;
