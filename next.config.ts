
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
    localPatterns: [
      {
        pathname: "/**",
      },
    ],
  },

  async redirects() {
    return [
      {
        source: "/programs/medical-coding-pro",
        destination: "/programs/medical-coding",
        permanent: true,
      },
      {
        source: "/courses/clinical-research-basics",
        destination: "/programs/cdm",
        permanent: true,
      },
      {
        source: "/courses",
        destination: "/programs",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
