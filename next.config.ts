import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  experimental: {
    cacheComponents: true,
  },
  turbopack: {
    rules: {
      "*.md": {
        loaders: ["text-loader"],
        as: "text",
      },
    },
  },
};

export default withPayload(nextConfig);
