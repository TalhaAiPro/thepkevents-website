import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyContactBar from "@/components/StickyContactBar";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";
import { localBusinessJsonLd, websiteJsonLd } from "@/lib/seo";

/** Site-wide default metadata. Har page apna title/description/canonical khud set karta hai. */
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Inflatable Mascot Costume Price in Pakistan | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "inflatable mascot costume",
    "inflatable costume price in Pakistan",
    "mascot costume on rent",
    "mascot costume kiraye par",
    "inflatable costume ki qeemat",
    "gorilla costume",
    "panda costume",
    "polar bear costume",
    "teddy bear mascot",
    "Faisalabad",
    "Lahore",
    "Karachi",
    "Islamabad",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  formatDetection: { telephone: true },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: "#0B1F3A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-PK">
      <body>
        {/* Keyboard users ke liye "skip to content" */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:font-bold focus:text-ink"
        >
          Main content par jayein
        </a>
        <JsonLd data={[localBusinessJsonLd(), websiteJsonLd()]} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <StickyContactBar />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
