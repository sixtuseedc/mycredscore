import type { Metadata } from "next";
import "./globals.css";
import Providers from "./providers";

export const metadata: Metadata = {
  title: "MyCredScore Nigeria | Enterprise Credit Intelligence",
  description:
    "MyCredScore Nigeria provides CBN-compliant, NDPR-aligned credit scoring infrastructure for individuals and lenders, powered by Open Banking via Mono.",
  keywords: [
    "credit score Nigeria",
    "credit scoring infrastructure",
    "open banking Nigeria",
    "Mono API credit check",
    "CBN compliant credit report",
  ],
  metadataBase: new URL("https://mycredscore.com"),
  openGraph: {
    title: "MyCredScore Nigeria | Enterprise Credit Intelligence",
    description:
      "CBN-compliant, NDPR-aligned credit scoring infrastructure for Nigeria, powered by Open Banking.",
    url: "https://mycredscore.com",
    siteName: "MyCredScore Nigeria",
    locale: "en_NG",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MyCredScore Nigeria",
  description: "Credit scoring infrastructure using Open Banking for Nigeria.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "No 17 Osumenyi Street, Awada",
    addressLocality: "Onitsha",
    addressRegion: "Anambra State",
    addressCountry: "NG",
  },
  telephone: "+2348132471238",
  email: "info@mycredscore.com",
  url: "https://mycredscore.com",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-white text-zinc-900 antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}