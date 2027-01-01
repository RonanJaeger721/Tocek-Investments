import type { Metadata } from "next";
import { Manrope, DM_Serif_Display } from "next/font/google";
import { Navigation, Footer } from "@/components/navigation";
import { ScrollEffects } from "@/components/experience";
import { company, mapsUrl, siteUrl } from "@/lib/content";
import "./globals.css";
import "./organic.css";
import "./theme.css";
import "./edition.css";
import { themeScript } from "@/components/theme-script";
const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
const serif = DM_Serif_Display({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Zadzamatura | The Winning Seed and Chemicals",
    template: "%s | Zadzamatura",
  },
  description: company.description,
  openGraph: {
    type: "website",
    siteName: "Zadzamatura",
    locale: "en_ZW",
    images: [
      {
        url: "/images/share.jpg",
        width: 1200,
        height: 630,
        alt: "Zadzamatura, the winning seed and chemicals. Tocek Seeds.",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${sans.variable} ${serif.variable}`}
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Navigation />
        <main id="main">{children}</main>
        <Footer />
        <ScrollEffects />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: company.agriculturalBrand,
              legalName: company.legalName,
              url: siteUrl,
              description: company.description,
              slogan: company.tagline,
              telephone: company.phone,
              hasMap: mapsUrl,
              address: {
                "@type": "PostalAddress",
                streetAddress:
                  "Plot K, Observatory Farm, Glenara Road, Mount Hampden",
                addressLocality: "Harare",
                addressCountry: "ZW",
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
