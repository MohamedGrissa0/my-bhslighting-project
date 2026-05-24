/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
  domains: [
    'static.vecteezy.com',
    'api-dev-minimal-v610.pages.dev',
    'img.favpng.com',
    'placehold.co',
    'pub-c5e31b5cdafb419fb247a8ac2e78df7a.r2.dev',
    'localhost' // ✅ Valid, no protocol or port
  ],
},

};

module.exports = nextConfig;
