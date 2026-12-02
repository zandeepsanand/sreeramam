import type { Metadata } from "next";
import { GoogleAnalytics } from '@next/third-parties/google';
import "./globals.css";
import { SearchFilterProvider } from "@/context/SearchFilterContext";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "https://devapadmam.com");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Sreeramam Heritage Stay | Luxury Villas in Trivandrum",
  description: "Experience Sreeramam Heritage Stay (5 BHK, 4 BHK, 3 BHK & 2 BHK) and curated royal heritage villas in Thiruvananthapuram, Kerala. Book direct for 0% platform fees.",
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
        <SearchFilterProvider>
          {children}
        </SearchFilterProvider>
      </body>
      <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID || "G-YOUR_MEASUREMENT_ID_HERE"} />
    </html>
  );
}

