import { createRequire } from 'module'
const require = createRequire(import.meta.url)

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: false },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
  webpack: (config) => {
    // Polyfill react/compiler-runtime for React 18 — required by @portabletext/editor (Sanity)
    config.resolve.alias['react/compiler-runtime'] = require.resolve(
      './src/mocks/react-compiler-runtime.js'
    )
    return config
  },
}

export default nextConfig
