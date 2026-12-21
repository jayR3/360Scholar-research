import { siteContent } from "../site-content";
import { servicePages, type ServicePageData } from "../service-pages-content";
import type { LegalDocument } from "../legal-content";
import { coachContent } from "../coach-content";

const BASE_URL = "https://research.360scholar.org/";
const ORG_ID = `${BASE_URL}#organization`;
const PARENT_ORG_ID = "https://www.360scholar.org/#organization";
const WEBSITE_ID = `${BASE_URL}#website`;
const WEBPAGE_ID = `${BASE_URL}#webpage`;
const SERVICE_ID = `${BASE_URL}#service`;
const FAQ_ID = `${BASE_URL}#faq`;
const ORG_NAME = "360 Scholar Research & Learning";

type BreadcrumbItem = {
  name: string;
  path: string;
};

function buildBreadcrumbList(items: BreadcrumbItem[], pageUrl: string) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? BASE_URL : `${BASE_URL}${item.path.replace(/^\//, "")}`
    }))
  };
}

function buildAdviceOffers() {
  return [
    {
      "@type": "Offer",
      name: siteContent.pricing.freeOffer,
      description: `Free ${siteContent.promo.freeDurationMinutes}-minute one-to-one academic advice session available through ${siteContent.pricing.freeThrough}.`,
      price: 0,
      priceCurrency: "GBP",
      validThrough: siteContent.promo.freeUntil,
      url: `${BASE_URL}pricing/`
    },
    {
      "@type": "Offer",
      name: "One-to-one advice session (hourly)",
      description: `One-to-one academic advice sessions starting at ${siteContent.pricing.rate} ${siteContent.pricing.rateUnit} from ${siteContent.pricing.paidFrom}. ${siteContent.pricing.refund}`,
      price: siteContent.promo.hourlyRateGBP,
      priceCurrency: "GBP",
      validFrom: siteContent.promo.freeUntil,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: siteContent.promo.hourlyRateGBP,
        priceCurrency: "GBP",
        unitCode: "HUR",
        unitText: "hour"
      },
      url: `${BASE_URL}pricing/`
    }
  ];
}

function buildOrganizationNode() {
  return {
    "@type": ["EducationalOrganization", "ProfessionalService"],
    "@id": ORG_ID,
    name: ORG_NAME,
    url: BASE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${BASE_URL}icon-192.png`,
      width: 192,
      height: 192
    },
    image: `${BASE_URL}og-image.jpg`,
    description: siteContent.seo.description,
    email: siteContent.contact.email,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: siteContent.contact.email,
      telephone: "+447535655738",
      url: "https://wa.me/447535655738",
      availableLanguage: ["English"]
    },
    parentOrganization: {
      "@type": "Organization",
      "@id": PARENT_ORG_ID,
      name: `${siteContent.brand.first} ${siteContent.brand.second}`,
      url: "https://www.360scholar.org/"
    },
    employee: [
      {
        "@type": "Person",
        "@id": `${BASE_URL}about/#lead-coach`,
        name: coachContent.leadCoach.name,
        jobTitle: "PhD Researcher & Research Coach",
        url: `${BASE_URL}about/`
      },
      {
        "@type": "Person",
        "@id": `${BASE_URL}about/#sales-manager`,
        name: coachContent.enquiriesLead.name,
        jobTitle: "Sales Manager",
        url: `${BASE_URL}contact/`
      }
    ],
    sameAs: [
      "https://www.360scholar.org/",
      ...siteContent.footer.socials.map((s) => s.url.trim()).filter(Boolean)
    ]
  };
}

function buildWebSiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: BASE_URL,
    name: ORG_NAME,
    inLanguage: "en-GB",
    publisher: { "@id": ORG_ID }
  };
}

/** Builds the Schema.org JSON-LD graph for the home landing page. */
export function buildHomeStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode(),
      buildWebSiteNode(),
      {
        "@type": "WebPage",
        "@id": WEBPAGE_ID,
        url: BASE_URL,
        name: siteContent.seo.title,
        description: siteContent.seo.description,
        inLanguage: "en-GB",
        dateModified: siteContent.seo.lastUpdated,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${BASE_URL}og-image.jpg`,
          width: 1200,
          height: 630
        },
        mainEntity: { "@id": SERVICE_ID }
      },
      {
        "@type": "Service",
        "@id": SERVICE_ID,
        name: "One-to-One Academic Coaching & Research Support",
        serviceType: "Academic Coaching",
        description: siteContent.hero.description,
        url: BASE_URL,
        image: `${BASE_URL}og-image.jpg`,
        areaServed: "GB",
        termsOfService: `${BASE_URL}terms-and-conditions/`,
        provider: { "@id": ORG_ID },
        audience: {
          "@type": "EducationalAudience",
          educationalRole: "student"
        },
        availableChannel: {
          "@type": "ServiceChannel",
          serviceLocation: {
            "@type": "VirtualLocation",
            url: BASE_URL
          }
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Academic coaching & 1:1 advice sessions",
          itemListElement: [
            ...siteContent.services.map((service) => ({
              "@type": "Offer",
              url: `${BASE_URL}services/${service.slug}/`,
              itemOffered: {
                "@type": "Service",
                name: service.title,
                description: service.description,
                url: `${BASE_URL}services/${service.slug}/`
              }
            })),
            ...buildAdviceOffers()
          ]
        }
      },
      {
        "@type": "FAQPage",
        "@id": FAQ_ID,
        url: `${BASE_URL}#faq`,
        isPartOf: { "@id": WEBPAGE_ID },
        mainEntity: siteContent.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer
          }
        }))
      }
    ]
  };
}

/** Builds Schema.org JSON-LD for the dedicated pricing page. */
export function buildPricingStructuredData(title: string, description: string) {
  const pageUrl = `${BASE_URL}pricing/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode(),
      buildWebSiteNode(),
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        inLanguage: "en-GB",
        dateModified: siteContent.seo.lastUpdated,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${BASE_URL}og-pricing.jpg`,
          width: 1200,
          height: 630
        },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        mainEntity: {
          "@type": "OfferCatalog",
          name: "Academic coaching & 1:1 advice pricing",
          itemListElement: buildAdviceOffers()
        }
      },
      buildBreadcrumbList(
        [
          { name: "Home", path: "/" },
          { name: "Pricing", path: "/pricing/" }
        ],
        pageUrl
      )
    ]
  };
}

/** Builds Schema.org JSON-LD for the dedicated contact page. */
export function buildContactStructuredData(title: string, description: string) {
  const pageUrl = `${BASE_URL}contact/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode(),
      buildWebSiteNode(),
      {
        "@type": "ContactPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        inLanguage: "en-GB",
        dateModified: siteContent.seo.lastUpdated,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${BASE_URL}og-contact.jpg`,
          width: 1200,
          height: 630
        },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` }
      },
      buildBreadcrumbList(
        [
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact/" }
        ],
        pageUrl
      )
    ]
  };
}

/** Builds Schema.org JSON-LD for the dedicated student feedback page. */
export function buildFeedbackStructuredData(title: string, description: string) {
  const pageUrl = `${BASE_URL}feedback/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode(),
      buildWebSiteNode(),
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        inLanguage: "en-GB",
        dateModified: siteContent.seo.lastUpdated,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${BASE_URL}og-feedback.jpg`,
          width: 1200,
          height: 630
        },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` }
      },
      buildBreadcrumbList(
        [
          { name: "Home", path: "/" },
          { name: "Feedback", path: "/feedback/" }
        ],
        pageUrl
      )
    ]
  };
}

/** Builds Schema.org JSON-LD for the /services/ hub page. */
export function buildServicesIndexStructuredData(title: string, description: string) {
  const pageUrl = `${BASE_URL}services/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode(),
      buildWebSiteNode(),
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        inLanguage: "en-GB",
        dateModified: siteContent.seo.lastUpdated,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${BASE_URL}og-services.jpg`,
          width: 1200,
          height: 630
        },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        mainEntity: {
          "@type": "ItemList",
          name: "Academic coaching services",
          itemListElement: servicePages.map((service, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: service.title,
            url: `${BASE_URL}services/${service.slug}/`
          }))
        }
      },
      buildBreadcrumbList(
        [
          { name: "Home", path: "/" },
          { name: "Services", path: "/services/" }
        ],
        pageUrl
      )
    ]
  };
}

/** Builds Schema.org JSON-LD for a dedicated service landing page. */
export function buildServicePageStructuredData(service: ServicePageData) {
  const pageUrl = `${BASE_URL}services/${service.slug}/`;
  const serviceNodeId = `${pageUrl}#service`;
  const webpageNodeId = `${pageUrl}#webpage`;
  const imageUrl = `${BASE_URL}${service.seo.imageUrl.replace(/^\//, "")}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode(),
      buildWebSiteNode(),
      {
        "@type": "WebPage",
        "@id": webpageNodeId,
        url: pageUrl,
        name: service.seo.title,
        description: service.seo.description,
        inLanguage: "en-GB",
        dateModified: siteContent.seo.lastUpdated,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: imageUrl,
          width: 1200,
          height: 630
        },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        mainEntity: { "@id": serviceNodeId }
      },
      {
        "@type": "Service",
        "@id": serviceNodeId,
        name: service.title,
        serviceType: service.shortTitle,
        description: service.seo.description,
        url: pageUrl,
        image: imageUrl,
        areaServed: "GB",
        termsOfService: `${BASE_URL}terms-and-conditions/`,
        provider: { "@id": ORG_ID },
        audience: {
          "@type": "EducationalAudience",
          educationalRole: "student"
        },
        availableChannel: {
          "@type": "ServiceChannel",
          serviceLocation: {
            "@type": "VirtualLocation",
            url: pageUrl
          }
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${service.title} — coaching & 1:1 advice`,
          itemListElement: buildAdviceOffers()
        }
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        url: `${pageUrl}#faq`,
        isPartOf: { "@id": webpageNodeId },
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer
          }
        }))
      },
      buildBreadcrumbList(
        [
          { name: "Home", path: "/" },
          { name: "Services", path: "/services/" },
          { name: service.shortTitle, path: `/services/${service.slug}/` }
        ],
        pageUrl
      )
    ]
  };
}

/** Builds Schema.org JSON-LD for legal pages (Privacy Policy, Terms & Conditions). */
export function buildLegalPageStructuredData(doc: LegalDocument) {
  const pageUrl = `${BASE_URL}${doc.slug}/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode(),
      buildWebSiteNode(),
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: `${doc.seo.title} | 360 Scholar`,
        description: doc.seo.description,
        inLanguage: "en-GB",
        dateModified: doc.lastUpdatedIso ?? siteContent.seo.lastUpdated,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${BASE_URL}${doc.seo.imageUrl.replace(/^\//, "")}`,
          width: 1200,
          height: 630
        },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` }
      },
      buildBreadcrumbList(
        [
          { name: "Home", path: "/" },
          { name: doc.breadcrumbLabel, path: `/${doc.slug}/` }
        ],
        pageUrl
      )
    ]
  };
}

/** Builds Schema.org JSON-LD for the /about/ page including James Success Odubia's verified Person & publication schema. */
export function buildAboutStructuredData(title: string, description: string) {
  const pageUrl = `${BASE_URL}about/`;
  const coachId = `${pageUrl}#lead-coach`;
  const { leadCoach, enquiriesLead } = coachContent;
  const coachSameAs = leadCoach.sameAs.map((item) => item.url.trim()).filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode(),
      buildWebSiteNode(),
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: `${title} | 360 Scholar`,
        description,
        inLanguage: "en-GB",
        dateModified: siteContent.seo.lastUpdated,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${BASE_URL}og-about.jpg`,
          width: 1200,
          height: 630
        },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        mainEntity: { "@id": coachId }
      },
      {
        "@type": "Person",
        "@id": coachId,
        name: leadCoach.name,
        jobTitle: "PhD Researcher & Research Coach",
        description: leadCoach.shortBio,
        url: pageUrl,
        identifier: {
          "@type": "PropertyValue",
          propertyID: "ORCID",
          value: leadCoach.orcid,
          url: leadCoach.orcidUrl
        },
        worksFor: { "@id": ORG_ID },
        affiliation: [
          {
            "@type": "CollegeOrUniversity",
            name: "University of Ibadan",
            department: "Department of Health Promotion & Education, Faculty of Public Health, College of Medicine"
          },
          {
            "@type": "CollegeOrUniversity",
            name: "Dove Francies University (DFICU)"
          }
        ],
        alumniOf: [
          { "@type": "CollegeOrUniversity", name: "The Open University" },
          { "@type": "CollegeOrUniversity", name: "Duke University" }
        ],
        award: [...leadCoach.distinctions],
        knowsAbout: [...leadCoach.expertiseAreas],
        ...(leadCoach.photoUrl
          ? { image: `${BASE_URL}${leadCoach.photoUrl.replace(/^\//, "")}` }
          : {}),
        ...(coachSameAs.length > 0 ? { sameAs: coachSameAs } : {})
      },
      ...(leadCoach.publications[0]
        ? [
            {
              "@type": "ScholarlyArticle",
              "@id": `${pageUrl}#pub-malaria-vaccination-2026`,
              headline: leadCoach.publications[0].title,
              datePublished: "2026",
              isPartOf: {
                "@type": "Periodical",
                name: "Health Science Reports"
              },
              publisher: {
                "@type": "Organization",
                name: "Wiley"
              },
              author: { "@id": coachId },
              url: "https://onlinelibrary.wiley.com/doi/10.1002/hsr2.73290",
              sameAs: [
                "https://onlinelibrary.wiley.com/doi/10.1002/hsr2.73290",
                "https://pmc.ncbi.nlm.nih.gov/articles/PMC13678115"
              ]
            }
          ]
        : []),
      {
        "@type": "Person",
        "@id": `${pageUrl}#sales-manager`,
        name: enquiriesLead.name,
        jobTitle: "Sales Manager",
        description: enquiriesLead.summary,
        worksFor: { "@id": ORG_ID }
      },
      buildBreadcrumbList(
        [
          { name: "Home", path: "/" },
          { name: "About & Coach", path: "/about/" }
        ],
        pageUrl
      )
    ]
  };
}
