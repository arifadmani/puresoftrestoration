import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  reactStrictMode: true,
  // Old-site paths Googlebot still requests (seen in Caddy logs Aug–Dec 2026).
  async redirects() {
    return [
      { source: "/blog", destination: "/", permanent: true },
      { source: "/blog/:path*", destination: "/", permanent: true },
      { source: "/portfolio", destination: "/soft-contents-restoration", permanent: true },
      { source: "/portfolio/:path*", destination: "/soft-contents-restoration", permanent: true },
      { source: "/testimonials", destination: "/about", permanent: true },
      { source: "/testimonials/:path*", destination: "/about", permanent: true },
      { source: "/wp", destination: "/", permanent: true },
      { source: "/wp/:path*", destination: "/", permanent: true },
      { source: "/contractors", destination: "/mitigation", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.pexels.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
