import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    remotePatterns: [{ hostname: "www.theproscloset.com"}] //URL's list used in this project for images 
  }
};

export default nextConfig;
