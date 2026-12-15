/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ["192.168.1.35"],
  distDir: process.env.NEXT_DIST_DIR || ".next",
};
export default nextConfig;
