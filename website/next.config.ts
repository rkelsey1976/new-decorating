import type { NextConfig } from "next";
import { RETIRED_BLOG_REDIRECTS } from "./lib/blog";

const nextConfig: NextConfig = {
  /* Retired blog posts that duplicated area pages: 301 to the area page */
  async redirects() {
    return Object.entries(RETIRED_BLOG_REDIRECTS).map(([slug, destination]) => ({
      source: `/blog/${slug}`,
      destination,
      statusCode: 301,
    }));
  },
};

export default nextConfig;
