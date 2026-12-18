import type { NextConfig } from "next";

// Constrained CI can run checks in-process without opening worker sockets.
const inProcess = process.env.NEXT_IN_PROCESS === "1";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  devIndicators: false,
  ...(inProcess && {
    experimental: { useTypeScriptCli: false, workerThreads: true, cpus: 2 },
  }),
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
