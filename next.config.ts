import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Photos are served straight from the Pexels CDN, resized by its own URL
    // params. Swap lib/image-loader.ts if you move to your own images.
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
  },
};

export default nextConfig;
