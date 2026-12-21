/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  trailingSlash: false,

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "flagcdn.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
    formats: ["image/avif", "image/webp"],
    deviceSizes: [390, 640, 750, 828, 1080, 1200, 1920, 2560],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 604800,
    dangerouslyAllowSVG: false,
  },

  compress: true,

  // Inline the (small, Tailwind-purged) CSS into the HTML so the first paint
  // does not wait for a separate render-blocking stylesheet request.
  experimental: {
    inlineCss: true,
  },

  typescript: {
    ignoreBuildErrors: true,
  },

  async redirects() {
    // One host only: canonicals, sitemap and structured data use the apex domain.
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.visaprocessinfo.com" }],
        destination: "https://visaprocessinfo.com/:path*",
        permanent: true,
      },
    ];
  },

  async rewrites() {
    return [
      // /sitemap.xml -> sitemap index
      {
        source: "/sitemap.xml",
        destination: "/api/sitemap-index",
      },
      // /sitemap/:id.xml -> /api/sitemap/:id (for sub-sitemaps)
      {
        source: "/sitemap/:id.xml",
        destination: "/api/sitemap/:id",
      },
    ];
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
        ],
      },
    ];
  },
};

export default nextConfig;

