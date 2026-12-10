import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Plain static files: can be hosted on cPanel/Apache, Cloudflare Pages or any CDN.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: { globalNotFound: true },
};

export default nextConfig;
