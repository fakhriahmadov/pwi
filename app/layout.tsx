import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/content/site";
import { isPreview } from "@/lib/content";
import { upcomingEvents } from "@/lib/events";
import "@/styles/fonts.css";
import "@/styles/design-system/tokens.css";
import "@/styles/design-system/bundle.css";
import "./globals.css";
import { JsonLd, organizationLd, websiteLd } from "@/lib/seo";

// Re-render hourly so events move to "Past" without a redeploy.
export const revalidate = 3600;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s · ${site.name}` },
  description: site.tagline,
  openGraph: { siteName: site.name, type: "website", locale: "en_GB", images: [{ url: "/og-default.jpg", width: 1200, height: 630, alt: site.name }] },
  twitter: { card: "summary_large_image" },
  alternates: { types: { "application/rss+xml": [{ url: "/news/rss.xml", title: "Daily brief" }, { url: "/insights/rss.xml", title: "Insights" }] } },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const plausible = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const preview = await isPreview();
  const nx = (await upcomingEvents()).find((e) => e.registration !== "closed");
  const next = nx ? { city: nx.city, href: nx.externalRegistrationUrl || `/events/${nx.slug}/register`, external: !!nx.externalRegistrationUrl } : null;
  return (
    <html lang="en">
      <head>
        {/* Fonts come from this site, not Google. The three used above the fold start downloading straight away. */}
        <link rel="preload" href="/fonts/space-grotesk-300-600-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/poppins-300-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/poppins-400-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
        <JsonLd data={[organizationLd(), websiteLd()]} />
        {plausible && <script defer data-domain={plausible} src="https://plausible.io/js/script.js" />}
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        {preview && (
          <div role="status" style={{ position: "sticky", top: 0, zIndex: 50, background: "var(--red)", color: "var(--paper)", padding: "10px var(--gutter)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 8, fontSize: 14 }}>
            <span><b>Preview</b> — you are seeing unpublished changes. Visitors don’t see them yet.</span>
            <a href="/api/preview/exit" style={{ color: "var(--paper)", fontWeight: 600 }}>Exit preview</a>
          </div>
        )}
        <Header next={next} />
        <main id="main">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
