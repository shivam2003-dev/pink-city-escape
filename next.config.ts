import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.GITHUB_PAGES === "true" ? "/pink-city-escape" : "",
  assetPrefix: process.env.GITHUB_PAGES === "true" ? "/pink-city-escape/" : undefined,
  trailingSlash: true,
};

export default nextConfig;
