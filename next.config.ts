import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.public.blob.vercel-storage.com',
      },
    ],
  },
}

module.exports = {
  allowedDevOrigins: ['10.136.80.110'],
  ...nextConfig,
}

export default nextConfig
