import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // vinext's local image optimizer expects Cloudflare ASSETS/IMAGES bindings.
  // The portfolio is intentionally validated from localhost, so serve the
  // already-sized local evidence files directly.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
