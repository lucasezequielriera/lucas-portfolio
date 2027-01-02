import type { NextConfig } from "next";

// Vercel Analytics/Speed Insights load their script and post events from
// same-origin paths (/_vercel/insights/*, /_vercel/speed-insights/*), next/font
// self-hosts Geist at build time, and every fetch() in the app is same-origin
// (/api/contact) — so 'self' covers everything without allowlisting any
// third-party host. 'unsafe-inline' stays for script/style because Next.js'
// App Router injects inline hydration scripts; adopting a nonce-based policy
// to drop it is a possible future hardening step, not required for this site.
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "frame-ancestors 'self'",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // The logos are flat artwork, so AVIF wins big over PNG here.
    formats: ["image/avif", "image/webp"],
    // Nothing on the site renders a logo above ~96px, and the brand SVG is
    // served as-is; generating the full default ladder only wastes cache.
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    deviceSizes: [640, 828, 1080, 1920],
    minimumCacheTTL: 60 * 60 * 24 * 365,
  },
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      {
        // Brand artwork is content-stable; let it sit in the browser cache.
        source: "/brand/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default nextConfig;
