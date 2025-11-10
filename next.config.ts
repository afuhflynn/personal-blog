import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  experimental: {
    cacheComponents: true,
  },
  webpack: (config, { isServer }) => {
    // Custom noParse function to prevent Webpack/Turbopack from parsing specific problematic files
    // This addresses both the .md file and the esbuild binary parsing issues.
    config.module.noParse = (content, resourcePath) => {
      // 1. Prevent parsing of .md files within node_modules
      if (
        resourcePath.endsWith(".md") &&
        resourcePath.includes("node_modules")
      ) {
        return true;
      }

      // 2. Prevent parsing of the specific esbuild binary within node_modules
      // The path identifies the native binary of esbuild, which should not be parsed as text.
      if (
        resourcePath.includes("node_modules/@esbuild/linux-x64/bin/esbuild")
      ) {
        return true;
      }

      // If neither of the above conditions match, allow Webpack to parse the module normally.
      return false;
    };

    return config;
  },
};

export default withPayload(nextConfig);
