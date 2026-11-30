const { PHASE_DEVELOPMENT_SERVER } = require('next/constants')

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'localhost',
      },
    ],
    unoptimized: false,
  },
  // Optimizaciones para desarrollo
  swcMinify: true,
  // Compilación más rápida en desarrollo
  experimental: {
    optimizeCss: false,
    outputFileTracingExcludes: { '/*': ['./_backup_web_anterior/**/*', './_backup_web_premium_v1/**/*'] },
  },
  async redirects() {
    return [
      { source: '/niveles/secundaria/:path*', destination: '/#niveles', permanent: false },
      {
        source: '/admision-2026',
        destination: '/admision',
        permanent: true,
      },
      {
        source: '/admision-2027',
        destination: '/admision',
        permanent: true,
      },
    ]
  },
  // Standalone desactivado temporalmente para evitar problemas con archivos estáticos
  // ...(process.env.NODE_ENV === 'production' && { output: 'standalone' }),
}

module.exports = (phase) => ({
  ...nextConfig,
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
})

