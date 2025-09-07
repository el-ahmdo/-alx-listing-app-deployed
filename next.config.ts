import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    domains: ["via.placeholder.com", "example.com"],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
