import withPWA from 'next-pwa'

const nextConfig = {
  reactStrictMode: true,

  // REQUIRED in Next.js 16 when using webpack plugins
  turbopack: {},
}

export default withPWA({
  dest: 'public',
  disable: process.env.NODE_ENV === 'development',
})(nextConfig)