import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  // Combine scheme, host and path changes into one response in Proxy.
  skipTrailingSlashRedirect: true,
  skipProxyUrlNormalize: true,
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
