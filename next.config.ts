import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["vocab.localhost"],
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
