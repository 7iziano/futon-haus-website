import type { NextConfig } from "next";
import { redirects as planRedirects } from "./src/data/content";

const nextConfig: NextConfig = {
  async redirects() {
    return planRedirects.map((item) => ({
      source: item.source,
      destination: item.destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
