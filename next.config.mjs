/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/wcu-digital-humanities',
  images: {
    unoptimized: true,
  },
  assetPrefix: '/wcu-digital-humanities/',
};

export default nextConfig;