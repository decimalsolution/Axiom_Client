import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    domains: [
      "res.cloudinary.com",
      "img.freepik.com",
      "firebasestorage.googleapis.com",
    ],
  },
};

export default nextConfig;
