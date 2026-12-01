/** @type {import('next').NextConfig} */
const nextConfig = {
  // Runs as a Node.js server: Vercel, or any host that supports Node.js (e.g. Hostinger VPS / Node.js apps).
  images: { remotePatterns: [{ protocol: 'https', hostname: '**' }] },
  poweredByHeader: false,
};

export default nextConfig;
