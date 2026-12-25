/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Lets a production build write somewhere other than .next, so it can never
  // clobber a dev server that is running from the same checkout.
  // Usage: $env:NEXT_DIST_DIR=".next-build"; npm run build
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    formats: ["image/avif", "image/webp"],
    // Every `quality` passed to next/image must be listed (required from Next 16).
    qualities: [75, 82],
  },
};

export default nextConfig;
