import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Allow Arena's proxied preview host to load Next.js development assets.
  allowedDevOrigins: ['*.e2b.app'],
}

export default nextConfig
