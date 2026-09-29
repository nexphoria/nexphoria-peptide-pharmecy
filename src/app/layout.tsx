import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/Footer";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import ClientModals from "@/components/ClientModals";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  // "optional" eliminates font-swap CLS; locally-hosted fonts load within the 100ms block window
  display: "optional",
  weight: ["300", "400", "500", "700"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "optional",
  weight: ["300", "400", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://nexphoria.com"
  ),
  title: {
    default: "Nexphoria — Physician-Guided Peptide Therapy",
    template: "%s | Nexphoria",
  },
  description:
    "Personalized peptide protocols, prescribed by licensed clinicians when appropriate and prepared by a US-licensed compounding pharmacy. Transparent sourcing and testing.",
  keywords: [
    "peptide therapy",
    "telehealth peptides",
    "compounded peptides",
    "GLP-1 program",
    "longevity medicine",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nexphoria.com",
    siteName: "Nexphoria",
    title: "Nexphoria — Physician-Guided Peptide Therapy",
    description:
      "Personalized peptide protocols, prescribed by licensed clinicians when appropriate. Transparent sourcing and testing.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Nexphoria — Physician-Guided Peptide Therapy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexphoria — Physician-Guided Peptide Therapy",
    description:
      "Personalized peptide protocols, prescribed by licensed clinicians when appropriate.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Replace with real token from Google Search Console → Settings → Ownership verification → HTML tag
    google: "nexphoria-gsc-verification-token",
  },
  alternates: {
    canonical: "https://nexphoria.com",
    languages: {
      "en-US": "https://nexphoria.com",
      "x-default": "https://nexphoria.com",
    },
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://nexphoria.com/#website",
  name: "Nexphoria",
  url: "https://nexphoria.com",
  description:
    "Physician-guided peptide therapy with transparent sourcing and testing.",
  inLanguage: "en-US",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://nexphoria.com/products?search={search_term_string}",
    },
    "query-input": "required name=search_term_string",
  },
};

const siteNavigationSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": "https://nexphoria.com/#navigation",
  name: "Site Navigation",
  itemListElement: [
    {
      "@type": "SiteNavigationElement",
      position: 1,
      name: "Protocols",
      description: "Physician-guided peptide protocols by goal",
      url: "https://nexphoria.com/protocols",
    },
    {
      "@type": "SiteNavigationElement",
      position: 2,
      name: "Find Your Protocol",
      description: "Two-minute quiz to match your goals to a protocol",
      url: "https://nexphoria.com/quiz",
    },
    {
      "@type": "SiteNavigationElement",
      position: 3,
      name: "How It Works",
      description: "From intake to clinician review to delivery",
      url: "https://nexphoria.com/how-it-works",
    },
    {
      "@type": "SiteNavigationElement",
      position: 4,
      name: "Bloodwork",
      description: "Lab testing and biomarker tracking",
      url: "https://nexphoria.com/bloodwork",
    },
    {
      "@type": "SiteNavigationElement",
      position: 5,
      name: "Science & Testing",
      description: "How our compounds are sourced and tested",
      url: "https://nexphoria.com/science",
    },
    {
      "@type": "SiteNavigationElement",
      position: 6,
      name: "FAQ",
      description: "Frequently asked questions",
      url: "https://nexphoria.com/faq",
    },
    {
      "@type": "SiteNavigationElement",
      position: 7,
      name: "About",
      description: "About Nexphoria",
      url: "https://nexphoria.com/about",
    },
  ],
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Nexphoria",
  url: "https://nexphoria.com",
  logo: "https://nexphoria.com/brand/logo-black.svg",
  description:
    "Physician-guided peptide therapy with transparent sourcing and testing.",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    email: "research@nexphoria.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full antialiased ${inter.variable} ${cormorant.variable}`}>
      <head>
        {/* Next.js font/google self-hosts fonts, so no external googleapis preconnect needed */}
        <link rel="preconnect" href="https://nexphoria-checkout.chiya-b60.workers.dev" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://nexphoria-checkout.chiya-b60.workers.dev" />
        {/* Preload LCP images — high priority for both breakpoints */}
        { }
        <link rel="preload" as="image" href="/brand/packaging-unboxing.webp" type="image/webp"
          media="(min-width: 769px)"
          // @ts-ignore fetchpriority is valid HTML attr
          fetchpriority="high"
        />
        <link rel="preload" as="image" href="/brand/packaging-unboxing-mobile.webp" type="image/webp"
          media="(max-width: 768px)"
          // @ts-ignore fetchpriority is valid HTML attr
          fetchpriority="high"
        />
        <link rel="icon" href="/favicon.png" type="image/png" />
        <GoogleAnalytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteNavigationSchema) }}
        />
      </head>
      <body className="min-h-full" style={{ backgroundColor: "#FAF8F5" }}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:rounded focus:bg-[#1A1A1A] focus:text-white focus:outline-none"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <ClientModals />
      </body>
    </html>
  );
}


