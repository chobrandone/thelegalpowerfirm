/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export so the site can be hosted on GitHub Pages (output goes to ./out)
  output: 'export',
  // Must match the GitHub repository name: https://<user>.github.io/thelegalpowerfirm/
  basePath: '/thelegalpowerfirm',
  // Emit about/index.html etc. so GitHub Pages serves /thelegalpowerfirm/about/ correctly
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
