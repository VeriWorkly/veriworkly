import type { Metadata } from "next";
import { Outfit } from "next/font/google";

import "../globals.css";

import { siteConfig } from "@/config/site";

import { ThemeProvider } from "@/provider/ThemeProvider";

import { Toaster } from "@/components/Toaster";
import { JsonLd } from "@/components/JsonLd";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),

  title: {
    default: "Professional Portfolio Builder | VeriWorkly Portfolio",
    template: "%s | VeriWorkly Portfolio",
  },
  description: siteConfig.description,

  keywords: [...siteConfig.keywords],

  authors: [{ name: "VeriWorkly Team" }],

  creator: "Gautam Raj",
  publisher: "Gautam Raj",

  category: "technology",

  openGraph: {
    type: "website",
    url: siteConfig.url,
    title: "Professional Portfolio Builder | VeriWorkly Portfolio",
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: "/og/landing-page-og.png",
        width: 1200,
        height: 630,
        alt: "VeriWorkly Portfolio preview",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Professional Portfolio Builder | VeriWorkly Portfolio",
    description: siteConfig.description,
    images: ["/og/landing-page-og.png"],
    creator: siteConfig.twitter.handle,
  },

  // Linked here, not from app/manifest.json: a file there is added to every page, published
  // portfolios included, and a user's site must not install as the VeriWorkly app (P-051).
  manifest: "/manifest.json",

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },

  appleWebApp: {
    title: "VeriWorkly Portfolio",
    statusBarStyle: "default",
    capable: true,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/",
    },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // The company node is the one on veriworkly.com (same @id, name, url and logo); this app adds its WebSite.
  const organizationSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteConfig.links.main}/#organization`,
        name: "VeriWorkly",
        url: siteConfig.links.main,
        logo: {
          "@type": "ImageObject",
          url: `${siteConfig.links.main}/brand/logo/veriworkly-icon-512.png`,
          width: 512,
          height: 512,
        },
        sameAs: [siteConfig.links.twitter, siteConfig.links.linkedin, siteConfig.links.github],
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        inLanguage: "en",
        publisher: { "@id": `${siteConfig.links.main}/#organization` },
      },
    ],
  };

  return (
    <html
      lang="en"
      className={outfit.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <JsonLd data={organizationSchema} />
      </head>

      <body>
        <ThemeProvider>
          {children}
          <Toaster position="bottom-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
