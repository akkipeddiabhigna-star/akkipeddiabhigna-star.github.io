/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static HTML export for GitHub Pages (no Node server).
  output: "export",
  trailingSlash: true,
  images: {
    // The Next image optimizer needs a server; serve images as-is.
    unoptimized: true,
  },
};

export default nextConfig;
