/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true, // 👈 important to allow /public images directly
  },
};

export default nextConfig;
