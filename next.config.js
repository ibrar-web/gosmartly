/** @type {import('next').NextConfig} */
const nextConfig = {
  // Image optimization
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
  },

  // Compression
  compress: true,

  // Production source maps disabled for smaller bundle
  productionBrowserSourceMaps: false,

  // Trailing slashes for better SEO
  trailingSlash: false,

  // React strict mode for development
  reactStrictMode: true,

  // Internationalization (optional, can be expanded later)
  i18n: null,

  // Headers for security and SEO
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ];
  },

  // Redirects (can be expanded for old URLs)
  async redirects() {
    return [];
  },

  // Rewrites (can be used for API proxying)
  async rewrites() {
    return [];
  },
};

module.exports = nextConfig;

