import type { NextConfig } from "next";

const backendTarget = (
  process.env.BACKEND_API_URL ||
  process.env.NEXT_PUBLIC_SERVER_URL ||
  process.env.PUBLIC_API_URL ||
  (process.env.NODE_ENV === "production"
    ? "https://playground-web-i74t.onrender.com"
    : "http://localhost:3001")
).replace(/\/+$/, "");

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${backendTarget}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
