import type { NextConfig } from "next";

// The site is exported as plain static files (out/), so it can be hosted anywhere:
// GitHub Pages, Cloudflare Pages, cPanel or any CDN.
// BASE_PATH is set when the site lives in a sub-folder, e.g. /al-danube-website-demo on GitHub Pages.
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
  },
  experimental: { globalNotFound: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
