import type { Metadata } from "next";
import { Montserrat, Raleway } from "next/font/google";
import { Analytics } from "@/components/Analytics";
import { CookieBanner } from "@/components/CookieBanner";
import { ATTRIBUTION_BOOT_SCRIPT } from "@/lib/attribution-script";
import { CONSENT_BOOT_SCRIPT } from "@/lib/consent-script";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { StickyCallBar } from "@/components/StickyCallBar";
import { businessJsonLd } from "@/lib/schema";
import {
  GOOGLE_SITE_VERIFICATION,
  GOOGLE_SITE_VERIFICATION_INFO,
  SHARE_IMAGE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";
import "./globals.css";

const sans = Raleway({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-sans-loaded",
  display: "swap",
});

const heading = Montserrat({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-heading-loaded",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  appleWebApp: {
    capable: false,
    title: SITE_NAME,
  },
  title: {
    default: `Plantation Shutter Repair in Los Angeles | ${SITE_NAME}`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "On-site plantation shutter repair in the San Fernando Valley and greater Los Angeles. Staples, louvers, tilt rods, hinges, magnets, plus blinds and Somfy shades. Call 818-392-8584.",
  openGraph: {
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    images: [SHARE_IMAGE.url],
  },
  verification: {
    google: [GOOGLE_SITE_VERIFICATION, GOOGLE_SITE_VERIFICATION_INFO],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${heading.variable}`}>
      <head>
        <script
          id="aaa-consent-default"
          dangerouslySetInnerHTML={{ __html: CONSENT_BOOT_SCRIPT }}
        />
      </head>
      <body>
        <Analytics />
        <script
          id="aaa-attr"
          dangerouslySetInnerHTML={{ __html: ATTRIBUTION_BOOT_SCRIPT }}
        />
        <JsonLd data={businessJsonLd()} />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <div className="site-shell">
          <Header />
          <main id="main" className="site-main">
            {children}
          </main>
          <Footer />
          <StickyCallBar />
          <CookieBanner />
        </div>
      </body>
    </html>
  );
}
