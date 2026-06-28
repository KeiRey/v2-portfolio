import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ['gsap', '@gsap/react', 'motion/react', 'react-icons'],
  },
  images: {
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;