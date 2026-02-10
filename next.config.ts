import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === 'production';
const repoName = 'resume';

const nextConfig: NextConfig = {
  output: 'export',
  distDir: 'dist',
  basePath: isProd ? `/${repoName}` : '',
  assetPrefix: isProd ? `/${repoName}/` : '',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
