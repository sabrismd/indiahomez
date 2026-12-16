import type { NextConfig } from "next";

// Served from https://<user>.github.io/indiahomez/ on GitHub Pages,
// unless a custom domain is configured later.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Static export keeps the site deployable to GitHub Pages
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  basePath: basePath || undefined,
};

export default nextConfig;
