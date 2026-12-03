import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // The CV used to live at /cv.pdf; old links now get the English version.
  async redirects() {
    return [{ source: "/cv.pdf", destination: "/cv-en.pdf", permanent: true }];
  },
};

export default nextConfig;
