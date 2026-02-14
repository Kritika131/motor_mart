/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  experimental: {
    serverComponentsHmrCache: false,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "hzthvdxjdwqtzonlhvlg.supabase.co",
      },
    ],
  },
};

export default nextConfig;
