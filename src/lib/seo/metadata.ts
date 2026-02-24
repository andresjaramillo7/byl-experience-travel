import type { Metadata } from "next";
import type { SiteConfig } from "@/types";

export type MetadataOverrides = {
    title?: string;
    description?: string;
    canonicalUrl?: string;
    keywords?: string[];
    openGraphImage?: string;
    robots?: {
        index?: boolean;
        follow?: boolean;
    };
};

export function buildMetadata(
    config: SiteConfig,
    overrides?: MetadataOverrides
): Metadata {
    const { baseUrl, brand, seo } = config;
    const resolvedUrl =
        overrides?.canonicalUrl
            ? new URL(overrides.canonicalUrl, baseUrl).toString()
            : baseUrl;
    const ogImage = overrides?.openGraphImage ?? seo.openGraphImage ?? "/og.png";
    const resolvedOgImage = new URL(ogImage, baseUrl).toString();

    return {
        metadataBase: new URL(baseUrl),
        title: overrides?.title ?? seo.title,
        description: overrides?.description ?? seo.description,
        keywords: overrides?.keywords ?? seo.keywords,
        alternates: {
            canonical: resolvedUrl,
            languages: {},
        },
        robots: {
            index: overrides?.robots?.index ?? true,
            follow: overrides?.robots?.follow ?? true,
        },
        openGraph: {
            title: overrides?.title ?? seo.title,
            description: overrides?.description ?? seo.description,
            url: resolvedUrl,
            siteName: brand.name,
            locale: seo.locale ?? "en_US",
            type: "website",
            images: [
                {
                    url: resolvedOgImage,
                    width: 1200,
                    height: 630,
                    alt: overrides?.title ?? seo.title,
                },
            ],
        },
        twitter: {
            creator: seo.twitterCreator,
            card: "summary_large_image",
            title: overrides?.title ?? seo.title,
            description: overrides?.description ?? seo.description,
            images: [resolvedOgImage],
        },
        authors: seo.author ? [{ name: seo.author }] : undefined,
    };
}
