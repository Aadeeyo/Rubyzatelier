import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Tangerine } from "next/font/google";
import "./globals.css";
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION, SERVICE_AREAS, HOME_TITLE, BUSINESS_ADDRESS, BUSINESS_PHONE, TIKTOK_HANDLE, INSTAGRAM_HANDLE } from "@/lib/site";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const tangerine = Tangerine({
  variable: "--font-tangerine",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Rubyzatelier",
    "women's fashion Ogijo",
    "elegant fashion Nigeria",
    "workwear Nigeria",
    "church outfits Nigeria",
    "fashion store Ogijo",
    "clothing store Itaoluwo",
    "clothing store Lukosi",
    "Ogun State fashion",
    "affordable elegant fashion",
  ],
  authors: [{ name: SITE_NAME }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: HOME_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: SITE_DESCRIPTION,
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  telephone: BUSINESS_PHONE,
  address: {
    "@type": "PostalAddress",
    ...BUSINESS_ADDRESS,
  },
  sameAs: [
    `https://www.tiktok.com/@${TIKTOK_HANDLE}`,
    `https://www.instagram.com/${INSTAGRAM_HANDLE}`,
  ],
  areaServed: SERVICE_AREAS,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "10:00", closes: "16:00" },
  ],
  priceRange: "₦₦",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${cormorant.variable} ${tangerine.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-espresso font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <div className="grain-overlay" />
        {children}
      </body>
    </html>
  );
}
