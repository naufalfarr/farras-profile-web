/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [],
  },
  redirects: async () => {
    return [];
  },
};

export default nextConfig;
