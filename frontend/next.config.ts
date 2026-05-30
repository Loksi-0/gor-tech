import isClient from '@/shared/functions/isClient'
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `http://${String(isClient ? process.env.CLIENT_API_DOMAIN : process.env.SERVER_API_DOMAIN)}/api/:path*`
      },
      {
        source: '/uploads/:path*',
        destination: `http://${String(process.env.CLIENT_API_DOMAIN)}/uploads/:path*`
      }
    ]
  },
  output: 'standalone',
  typescript: {
    ignoreBuildErrors: process.env.IGNORE_BUILD_TYPE_ERRORS === 'true'
  },
  images: {
    unoptimized: process.env.UNOPTIMIZE_IMAGES === 'true',
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'gortech.ru',
        port: '',
        pathname: '/uploads/**',
        search: ''
      },
      {
        protocol: 'https',
        hostname: 'gortech.vodkand.ru',
        port: '',
        pathname: '/uploads/**',
        search: ''
      }
    ]
  }
}

export default nextConfig
