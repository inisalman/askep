/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'standalone',
  async redirects() {
    return [
      {
        source: '/diagnosis/risko-distres-spiritual',
        destination: '/diagnosis/risiko-distres-spiritual',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
