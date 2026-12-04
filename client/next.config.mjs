/** @type {import('next').NextConfig} */
const nextConfig = {
  // Runs as a Node.js server: Vercel, or any host that supports Node.js (e.g. Hostinger VPS / Node.js apps).
  images: { remotePatterns: [{ protocol: 'https', hostname: '**' }] },
  poweredByHeader: false,
  // Allow photo uploads from the admin (Vercel caps request bodies at 4.5 MB).
  experimental: { serverActions: { bodySizeLimit: '4.5mb' } },
};

export default nextConfig;
