import type { NextConfig } from "next";

const githubPagesBasePath =
  process.env.GITHUB_PAGES === "true" ? "/ai-product-portfolio" : "";

const nextConfig: NextConfig = {
  basePath: githubPagesBasePath,
  assetPrefix: githubPagesBasePath || undefined,
  // vinext's local image optimizer expects Cloudflare ASSETS/IMAGES bindings.
  // The portfolio is intentionally validated from localhost, so serve the
  // already-sized local evidence files directly.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
