import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  cacheComponents: true,

  webpack(config) {
    // This prevents bundling of esbuild binaries or markdown files
    config.module.rules.push({
      test: /\.(md|bin)$/,
      type: "asset/resource",
    });
    return config;
  },
};

export default withPayload(nextConfig);
