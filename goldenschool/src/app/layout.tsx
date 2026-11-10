import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Golden Future Public School | Madhupur, Robertsganj, Sonbhadra",
  description:
    "Official website of Golden Future Public School, Madhupur, Robertsganj, Sonbhadra, UP (UDISE: 09700319516). Providing excellence in foundational primary and upper primary education since 2015.",
  keywords: [
    "Golden Future Public School",
    "Madhupur School",
    "Robertsganj School",
    "Sonbhadra School",
    "Best school in Robertsganj",
    "English medium school Sonbhadra",
    "UDISE 09700319516",
    "Schools in Uttar Pradesh",
  ],
  authors: [{ name: "Golden Future Public School" }],
  openGraph: {
    title: "Golden Future Public School | Madhupur, Robertsganj, Sonbhadra",
    description:
      "Nurturing bright minds, character values, and lifelong learning in Sonbhadra since 2015. Classes 1 to 8 Recognized.",
    url: "https://goldenfuturemadhupur.edu.in",
    siteName: "Golden Future Public School",
    locale: "en_IN",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "Golden Future Public School",
    alternateName: "Golden Future Public School Madhupur",
    url: "https://goldenfuturemadhupur.edu.in",
    logo: "https://goldenfuturemadhupur.edu.in/favicon.ico",
    description:
      "A premier co-educational institution in Madhupur, Robertsganj, Sonbhadra offering primary and upper primary education with strong academic and moral foundations since 2015.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Madhupur, Bat Bantara",
      addressLocality: "Robertsganj",
      addressRegion: "Uttar Pradesh",
      postalCode: "231216",
      addressCountry: "IN",
    },
    identifier: "09700319516",
    foundingDate: "2015",
  };

  return (
    <html
      lang="en"
      className="h-full scroll-smooth"
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Poppins:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className="min-h-full flex flex-col font-sans text-[#202B3C] bg-[#FAFAF7] antialiased selection:bg-[#F2B544]/30 selection:text-[#142D52]"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
