/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  transpilePackages: ["framer-motion"], // <-- FIXED here
};

module.exports = nextConfig;
