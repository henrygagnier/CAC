// next.config.mjs
import path from "node:path";

/** @type {import('next').NextConfig} */
const nextConfig = {
    // keep whatever you already have here…
    outputFileTracingRoot: path.join(process.cwd()),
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
