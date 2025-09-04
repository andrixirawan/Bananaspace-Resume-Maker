import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  webpack: (config) => {
    // Block canvas untuk menghindari native binding error
    config.resolve.alias.canvas = false;
    config.externals.push({ canvas: "commonjs canvas" });
    return config;
  },
};

export default nextConfig;
