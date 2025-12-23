import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Audioboom
      { protocol: "https", hostname: "audioboom.com" },

      // Podbean (Pixel Gaiden)
      { protocol: "https", hostname: "pixelgaiden.podbean.com" },
      { protocol: "https", hostname: "pbcdn1.podbean.com" },
      { protocol: "https", hostname: "pbcdn2.podbean.com" },

      // Self-hosted podcast sites (WordPress etc.)
      { protocol: "https", hostname: "caneandrinse.com" },
      { protocol: "https", hostname: "www.caneandrinse.com" },
    ],
  },
};

export default nextConfig;
