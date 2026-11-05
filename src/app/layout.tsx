import type { Metadata } from "next";
import "./globals.css";
import { SiteShell } from "@/components/layout/SiteShell";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { siteConfig } from "@/data/site-config";
import { SplashScreen } from "@/components/layout/SplashScreen"; // Import the splash screen
import { CustomCursor } from "@/components/customeCursor";
import SmoothScroll from "@/components/layout/SmoothScroll";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Digital innovation, made practical`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Zoho partner",
    "Salesforce partner",
    "website development",
    "digital marketing",
    "SRG Digi World",
  ],
  openGraph: {
    title: `${siteConfig.name} — Digital innovation, made practical`,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/favicon.ico`,
    email: siteConfig.email,
    telephone: siteConfig.phoneIndia,
    sameAs: Object.values(siteConfig.socials),
  };

  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>
          {/* Add SplashScreen here */}
          <SplashScreen />
          <CustomCursor />
          <SiteShell><SmoothScroll>{children}</SmoothScroll></SiteShell>
        </ThemeProvider>
      </body>
    </html> 
  );
}