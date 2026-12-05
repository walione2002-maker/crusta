import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    unoptimized: false,
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      { source: "/about", destination: "/our-story", permanent: false },
      { source: "/complaints", destination: "/submit-complaint", permanent: false },
      { source: "/delivery", destination: "/delivery-info", permanent: false },
      { source: "/privacy", destination: "/privacy-policy", permanent: false },
      { source: "/build-your-sub", destination: "/build-your-own-sub", permanent: false },
      { source: "/cart", destination: "/?cart=open", permanent: false },
      { source: "/login", destination: "/?auth=login", permanent: false },
      { source: "/register", destination: "/?auth=signup", permanent: false },
    ];
  },
};

export default nextConfig;
