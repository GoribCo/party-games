import { hostname, networkInterfaces } from 'node:os';
import type { NextConfig } from 'next';

// Where the site lives on its domain, for example "/games". Empty for the root of a domain.
const basePath = (process.env.PAGES_BASE_PATH ?? '').replace(/\/$/, '');

// This computer's own addresses, so that `pnpm dev` also works on a phone in the same Wi-Fi.
const ownAddresses = Object.values(networkInterfaces()).flatMap((list) =>
  (list ?? []).filter((a) => a.family === 'IPv4').map((a) => a.address)
);

const nextConfig: NextConfig = {
  allowedDevOrigins: [...ownAddresses, hostname().toLowerCase()],
  output: 'export',
  basePath,
  trailingSlash: true, // /help/ → help/index.html, which every static host understands
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  experimental: { globalNotFound: true }, // src/app/global-not-found.tsx; each language has a root layout of its own
  turbopack: {
    rules: {
      '*.css': { loaders: ['@tailwindcss/turbopack'], as: '*.css' },
    },
  },
};

export default nextConfig;
