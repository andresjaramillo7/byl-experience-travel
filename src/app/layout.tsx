import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/metadata";
import { Geist, Geist_Mono } from "next/font/google";
import { siteConfig } from "@/config/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { buildOrganizationJsonLd, buildWebsiteJsonLd, buildLocalBusinessJsonLd, buildFAQJsonLd } from "@/lib/seo/jsonld";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const htmlLang = (siteConfig.seo.locale ?? "en").split("_")[0];

export function generateMetadata(): Metadata {
  return buildMetadata(siteConfig);
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = buildOrganizationJsonLd(siteConfig);
  const websiteJsonLd = buildWebsiteJsonLd(siteConfig);
  const localBusinessJsonLd = buildLocalBusinessJsonLd(siteConfig);
  const faqJsonLd = siteConfig.faq ? buildFAQJsonLd(siteConfig.faq.faqs) : null;

  return (
    <html lang={htmlLang}>
      <head>
        <link rel="preload" as="image" href="/header-1920.webp" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd),
          }}
        />
        {localBusinessJsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(localBusinessJsonLd),
            }}
          />
        )}
        {faqJsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(faqJsonLd),
            }}
          />
        )}
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
