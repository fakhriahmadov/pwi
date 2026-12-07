import type { NextConfig } from "next";

// Old Wix URLs → new URLs, so links and search rankings survive the move.
const nextConfig: NextConfig = {
  // Admin image uploads (5 MB max per image, checked in app/admin/about/actions.ts)
  // inlineCss: styles arrive inside the page itself, so the first paint does not wait for separate style-sheet downloads.
  experimental: { serverActions: { bodySizeLimit: "6mb" }, inlineCss: true },
  // The investor simulator is served only to confirmed members, so it lives outside public/.
  outputFileTracingIncludes: { "/investors/simulator": ["./content/investors/**"], "/og": ["./lib/og-fonts/**"] },
  // The region filter on All news is a pre-built page per region; the address visitors see stays /news?region=…
  async rewrites() {
    return { beforeFiles: [{ source: "/news", has: [{ type: "query", key: "region", value: "(?<region>[a-z-]+)" }], destination: "/news/r/:region" }] };
  },
  async redirects() {
    return [
      { source: "/post/:slug", destination: "/insights/:slug", permanent: true },
      { source: "/blog", destination: "/insights", permanent: true },
      { source: "/research", destination: "/insights", permanent: true },
      // Indexes now live on the Insights page; each index keeps its own page at /indexes/[slug]
      { source: "/indexes", destination: "/insights", permanent: true },
      { source: "/research/:slug", destination: "/indexes/:slug", permanent: true },
      { source: "/future-summit", destination: "/events/future-summit-vienna-2026", permanent: true },
      { source: "/future-summit-ibiza", destination: "/events/future-summit-ibiza-2027", permanent: true },
      { source: "/event-details/future-summit-vienna", destination: "/events/future-summit-vienna-2026/register", permanent: true },
      { source: "/event-details/:slug", destination: "/events", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/fonts/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
        ],
      },
      {
        // Uploaded files (/media/…) set their own, stricter policy (SVGs are sandboxed), so they are left out here.
        source: "/((?!media/).*)",
        headers: [
          // Where the site may load things from. Next.js needs inline scripts/styles; everything else is limited to the
          // site itself plus the few services it uses (Google Fonts, Plausible, the PDF library on the investor simulator).
          { key: "Content-Security-Policy", value: [
            "default-src 'self'",
            "script-src 'self' 'unsafe-inline' https://plausible.io https://cdnjs.cloudflare.com",
            "style-src 'self' 'unsafe-inline'",
            "font-src 'self' data:",
            "img-src 'self' data: blob: https:",
            "connect-src 'self' https://plausible.io",
            "frame-src 'self'",
            "frame-ancestors 'self'",
            "form-action 'self' https://checkout.stripe.com https://accounts.google.com https://www.linkedin.com",
            "object-src 'none'",
            "base-uri 'self'",
            "upgrade-insecure-requests",
          ].join("; ") },
        ],
      },
    ];
  },
};

export default nextConfig;
