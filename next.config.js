/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable image optimization
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "via.placeholder.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
    formats: ["image/avif", "image/webp"],
  },

  // Enable gzip compression
  compress: true,

  // No custom Cache-Control: Next already marks its hashed /_next/static files
  // immutable in production. A blanket rule here also froze dev chunks and
  // un-hashed public/ images (e.g. /cat.png) in browsers for a year.

  // Enable React strict mode
  reactStrictMode: true,
};

module.exports = nextConfig;
