/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  // Blog posts are standalone HTML files in public/blog. Serve them at clean URLs:
  // /blog -> public/blog/index.html, /blog/<slug> -> public/blog/<slug>.html
  // (the slug pattern excludes dots, so /blog/blog.css and /blog/blog.js still load normally)
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/blog', destination: '/blog/index.html' },
        { source: '/blog/:slug([a-z0-9-]+)', destination: '/blog/:slug.html' },
      ],
    };
  },

  // Basic security headers on every response; long cache for static media.
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      {
        // Only the self-hosted videos in /public; Next already caches its own /_next assets.
        source: '/:file([a-z_]+\.mp4)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }],
      },
    ];
  },

  // Canonical host is www. Redirect the bare domain so Google only ever sees one version.
  // (Do NOT also configure Vercel to redirect www -> non-www, or you will create a loop.)
  async redirects() {
    return [
      // Duplicate URLs for the blog index (the static file and the rewrite both match).
      { source: '/blog/index', destination: '/blog', permanent: true },
      { source: '/blog/index.html', destination: '/blog', permanent: true },
      // Pages removed in the 2026 redesign (no keyword of their own); send visitors and links to the closest page.
      { source: '/reviews', destination: '/', permanent: true },
      { source: '/travel-styles', destination: '/tours', permanent: true },
      { source: '/travel-style/friends', destination: '/offers/group-tour-packages-from-delhi', permanent: true },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'rangrezholidays.com' }],
        destination: 'https://www.rangrezholidays.com/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
