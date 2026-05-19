import type { NextConfig } from "next";
import { redirects as planRedirects } from "./src/data/content";

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const repoName = "futon-haus-website";

const nextConfig: NextConfig = {
  ...(isGitHubPages
    ? {
        output: "export" as const,
        basePath: `/${repoName}`,
        assetPrefix: `/${repoName}/`,
        images: {
          unoptimized: true,
        },
        trailingSlash: true,
      }
    : {
        async redirects() {
          return planRedirects.map((item) => ({
            source: item.source,
            destination: item.destination,
            permanent: true,
          }));
        },
      }),
};

export default nextConfig;
