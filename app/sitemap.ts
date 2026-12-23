import type { MetadataRoute } from "next";
import { privacyPolicyDoc, termsAndConditionsDoc } from "../legal-content";
import { servicePages } from "../service-pages-content";
import { siteContent } from "../site-content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(siteContent.seo.lastUpdated);
  const legalEntries = [privacyPolicyDoc, termsAndConditionsDoc]
    .filter((doc) => !doc.isDraft)
    .map((doc) => ({
      url: `https://research.360scholar.org/${doc.slug}/`,
      lastModified: doc.lastUpdatedIso ? new Date(doc.lastUpdatedIso) : lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.3
    }));

  return [
    {
      url: "https://research.360scholar.org/",
      lastModified,
      changeFrequency: "monthly",
      priority: 1
    },
    {
      url: "https://research.360scholar.org/services/",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9
    },
    ...servicePages.map((service) => ({
      url: `https://research.360scholar.org/services/${service.slug}/`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.9
    })),
    {
      url: "https://research.360scholar.org/pricing/",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9
    },
    {
      url: "https://research.360scholar.org/about/",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8
    },
    {
      url: "https://research.360scholar.org/contact/",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9
    },
    {
      url: "https://research.360scholar.org/feedback/",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5
    },
    ...legalEntries
  ];
}
