import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/nextjs-app-gh-pages",
  images: {
    unoptimized: true,
  },
  output: "export",
  reactStrictMode: true,
};

export default nextConfig;
