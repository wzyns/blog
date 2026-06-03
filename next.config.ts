import type { NextConfig } from "next";

const isStaticExport = process.env.NEXT_OUTPUT === "export";
const pagesBasePath = process.env.PAGES_BASE_PATH || "";

const nextConfig: NextConfig = {
  ...(isStaticExport
    ? {
        output: "export",
        trailingSlash: true,
        basePath: pagesBasePath || undefined,
        assetPrefix: pagesBasePath || undefined,
        images: {
          unoptimized: true,
        },
      }
    : {}),
};

export default nextConfig;
