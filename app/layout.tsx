import type { CSSProperties, ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import { PromoBanner } from "../components/promo-banner";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { TidioChat } from "../components/tidio-chat";
import { siteContent } from "../site-content";
import "./globals.css";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-display" });

const themeStyles = Object.fromEntries(
  Object.entries(siteContent.theme).map(([name, value]) => [`--${name}`, value])
) as CSSProperties;

export const viewport: Viewport = {
  themeColor: "#0b1f3a"
};

export const metadata: Metadata = {
  metadataBase: new URL("https://research.360scholar.org"),
  applicationName: "360 Scholar Research & Learning",
  authors: [{ name: "360 Scholar Research", url: "https://research.360scholar.org/" }],
  creator: "360 Scholar Research",
  publisher: "360 Scholar",
  category: "education",
  title: {
    default: siteContent.seo.title,
    template: "%s | 360 Scholar"
  },
  description: siteContent.seo.description,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  openGraph: {
    siteName: "360 Scholar Research & Learning",
    type: "website",
    locale: "en_GB",
    title: siteContent.seo.title,
    description: siteContent.seo.description,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "360 Scholar — One-to-one academic coaching and research guidance"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: siteContent.seo.title,
    description: siteContent.seo.description,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "360 Scholar — One-to-one academic coaching and research guidance"
      }
    ]
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/360scholar-mark.svg", type: "image/svg+xml" },
      { url: "/icon-48.png", type: "image/png", sizes: "48x48" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" }
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }]
  }
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const initialPromoStage =
    Date.now() < Date.parse(siteContent.promo.freeUntil) ? "free" : "paid";

  return (
    <html lang="en-GB" className={`${dmSans.variable} ${manrope.variable}`} style={themeStyles}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <PromoBanner initialStage={initialPromoStage} />
        <SiteHeader />
        {children}
        <SiteFooter />
        <TidioChat />
      </body>
    </html>
  );
}
