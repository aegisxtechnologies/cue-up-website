import type { Metadata, Viewport } from "next";
import Link from "next/link";
import SiteHeader from "./components/SiteHeader";
import JsonLd from "./components/JsonLd";
import ShareWhatsApp from "./components/ShareWhatsApp";
import { PAGES } from "./components/pages";
import { INDEXABLE, OG_IMAGE, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "./lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "CueUp: the snooker app for club players in Pakistan",
    template: "%s · CueUp",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  category: "sports",
  alternates: { canonical: "/" },
  robots: INDEXABLE
    ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } }
    : { index: false, follow: false },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    title: "CueUp: the snooker app for club players in Pakistan",
    description: SITE_DESCRIPTION,
    locale: "en_PK",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "CueUp: the snooker app for club players in Pakistan",
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  formatDetection: { telephone: false, email: false, address: false },
};

const SITE_GRAPH = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#org`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/apple-touch-icon.png`,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      inLanguage: "en",
      description: SITE_DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#org` },
    },
    {
      "@type": "MobileApplication",
      "@id": `${SITE_URL}/#app`,
      name: SITE_NAME,
      operatingSystem: "Android",
      applicationCategory: "SportsApplication",
      description:
        "A snooker app for friends who play at clubs in Pakistan. Challenge a friend, both players confirm the score, and an Elo-style rating moves. In development; Android first, iPhone after.",
      publisher: { "@id": `${SITE_URL}/#org` },
      countriesSupported: "PK",
      inLanguage: "en",
    },
  ],
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={SITE_GRAPH} />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <footer className="site-foot">
          <div className="wrap foot-grid">
            <div className="foot-brand">
              <Link className="brand" href="/">
                <img src="/logo-mark.svg" alt="" width="30" height="30" />
                <span>CueUp</span>
              </Link>
              <p>Snooker with your friends, scored fairly. In development. Android first, iPhone after.</p>
              <ShareWhatsApp className="foot-share" label="Tell a friend on WhatsApp" />
            </div>
            <nav className="foot-nav" aria-label="Footer">
              <Link href="/">Home</Link>
              {PAGES.map((p) => (
                <Link key={p.href} href={p.href}>
                  {p.label}
                </Link>
              ))}
            </nav>
            <p className="foot-legal">
              Not affiliated with the PBSA. App screens and all names, clubs and ratings in them are
              invented sample data. No betting, no stakes, no money.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
