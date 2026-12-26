/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  images: {
    unoptimized: true,
    maximumDiskCacheSize: 0,
  },
  outputFileTracingIncludes: {
    '/**': ['./.v0-cms/**/*.md'],
  },
}

export default nextConfig
