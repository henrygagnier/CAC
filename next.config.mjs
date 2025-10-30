// next.config.mjs
import path from "node:path";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // keep whatever you already have here…
  outputFileTracingRoot: path.join(process.cwd()),
  // Avoid OneDrive locking .next by using a custom dist dir
  distDir: ".next_local",
  // Prevent React 18 StrictMode dev double-invoke that re-mounts components
  reactStrictMode: false,
  async redirects() {
    return [
      {
        source: "/dashboard",
        destination: "/",
        permanent: false, // 307
      },
    ];
  },
};

export default nextConfig;
