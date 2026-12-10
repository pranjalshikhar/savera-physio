import type { NextConfig } from "next";

// GitHub Pages serves static files only. For a project site (user.github.io/repo)
// set NEXT_PUBLIC_BASE_PATH=/repo. For a user site or custom domain leave it empty.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
  trailingSlash: true,
};

export default nextConfig;
