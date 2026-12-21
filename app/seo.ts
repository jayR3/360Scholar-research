import type { Metadata } from "next";

const SITE_NAME = "360 Scholar Research & Learning";
const DEFAULT_OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "360 Scholar — One-to-one academic coaching and research guidance"
};

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  imageUrl?: string;
  imageAlt?: string;
  useRootTitle?: boolean;
  profile?: {
    firstName: string;
    lastName: string;
  };
};

/** Builds consistent page-level metadata with per-route canonical, hreflang, Open Graph, and Twitter tags. */
export function buildPageMetadata({
  title,
  description,
  path,
  imageUrl,
  imageAlt,
  useRootTitle = false,
  profile
}: PageMetadataOptions): Metadata {
  const fullTitle = useRootTitle ? title : `${title} | 360 Scholar`;
  const ogImage = imageUrl
    ? {
        url: imageUrl,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: imageAlt ?? fullTitle
      }
    : DEFAULT_OG_IMAGE;

  const openGraph: Metadata["openGraph"] = profile
    ? {
        siteName: SITE_NAME,
        type: "profile",
        firstName: profile.firstName,
        lastName: profile.lastName,
        url: path,
        locale: "en_GB",
        title: fullTitle,
        description,
        images: [ogImage]
      }
    : {
        siteName: SITE_NAME,
        type: "website",
        url: path,
        locale: "en_GB",
        title: fullTitle,
        description,
        images: [ogImage]
      };

  return {
    title: useRootTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: path,
      languages: {
        "en-GB": path,
        "x-default": path
      }
    },
    openGraph,
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage]
    }
  };
}
