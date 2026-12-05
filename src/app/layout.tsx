import type { Metadata } from "next";
import { GoogleAnalytics } from '@next/third-parties/google';
import "./globals.css";
import { SearchFilterProvider } from "@/context/SearchFilterContext";
import { StructuredData } from "@/components/StructuredData";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sreeramam.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  title: "Sreeramam Heritage Stay | Heritage Stay in Thiruvananthapuram",
  description:
    "Book Sreeramam Heritage Stay, a luxury 5BHK & 2BHK heritage villa in Oruvathilkotta, Anayara near Lulu Mall, Thiruvananthapuram. Direct rates & free parking.",
  openGraph: {
    title: "Sreeramam Heritage Stay | Heritage Stay in Thiruvananthapuram",
    description:
      "Book Sreeramam Heritage Stay, a luxury 5BHK & 2BHK heritage villa in Oruvathilkotta, Anayara near Lulu Mall, Thiruvananthapuram. Direct rates & free parking.",
    url: "https://sreeramam.vercel.app",
    siteName: "Sreeramam Heritage Stay",
    type: "website",
    images: [
      {
        url: "/images/sreeramam5bhk/sree1.jpeg",
        width: 1200,
        height: 630,
        alt: "Sreeramam Heritage Stay — Heritage Stay in Thiruvananthapuram",
      },
    ],
  },
  verification: {
    google: "googledb4b5371a40aa379",
  },
};

export const viewport = {
  themeColor: "#FAF7F2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning className="bg-background text-foreground antialiased selection:bg-gold selection:text-white">
        <StructuredData />
        <SearchFilterProvider>
          {children}
        </SearchFilterProvider>
      </body>
      <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID || "G-YOUR_MEASUREMENT_ID_HERE"} />
    </html>
  );
}

