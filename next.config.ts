import type { NextConfig } from 'next';

// Where the site lives on its domain, for example "/games". Empty for the root of a domain.
const basePath = (process.env.PAGES_BASE_PATH ?? '').replace(/\/$/, '');

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true, // /cap-flick/ → cap-flick/index.html, which every static host understands
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  turbopack: {
    rules: {
      '*.css': { loaders: ['@tailwindcss/turbopack'], as: '*.css' },
    },
  },
};

export default nextConfig;
