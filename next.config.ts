import type { NextConfig } from "next";
import { resolve } from "path";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/oscar/build-1772325220234",
  images: { unoptimized: true },
  turbopack: {
    root: resolve(__dirname),
  },
};

export default nextConfig;
