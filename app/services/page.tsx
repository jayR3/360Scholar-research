import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "../../components/breadcrumbs";
import { JsonLd } from "../../components/json-ld";
import { siteContent } from "../../site-content";
import { buildPageMetadata } from "../seo";
import { buildServicesIndexStructuredData } from "../structured-data";

const PAGE_TITLE = "1:1 Academic Coaching Services";
const PAGE_DESCRIPTION =
  "Explore our four 1:1 academic coaching services: coursework strategy, research methods and data analysis, writing feedback and dissertation coaching.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/services/",
  imageUrl: "/og-services.jpg",
  imageAlt: "360 Scholar — Four focused academic coaching services across every discipline"
});

export default function ServicesIndexPage() {
  const structuredData = buildServicesIndexStructuredData(PAGE_TITLE, PAGE_DESCRIPTION);

  return (
    <>
      <JsonLd data={structuredData} />

      <main id="main">
        <header className="subpage-hero">
          <div className="container">
            <Breadcrumbs currentPage="Services" />
            <p className="eyebrow"><span className="eyebrow-rule"></span>{siteContent.support.kicker}</p>
            <h1>Focused one-to-one academic coaching for every stage.</h1>
            <p className="hero-lede">{siteContent.support.description}</p>
          </div>
        </header>

        <section className="intro-section section-pad" aria-labelledby="services-directory-title">
          <div className="container">
            <div className="section-heading heading-split">
              <div>
                <p className="eyebrow"><span className="eyebrow-rule"></span>Choose your focus</p>
                <h2 id="services-directory-title">Four ways we support your <em>own</em> work.</h2>
              </div>
              <p className="section-intro">
                Select any service below to see what sessions cover, an illustrative coaching example, academic integrity boundaries and answers to common questions.
              </p>
            </div>

            <div className="services-grid">
              {siteContent.services.map((service) => (
                <article className="service-card" key={service.slug}>
                  <div className="service-card-top">
                    <span className="service-number">{service.number}</span>
                    <span className="service-tag">{service.tag}</span>
                  </div>
                  <div className="service-glyph" aria-hidden="true">✳</div>
                  <h3>
                    <Link className="service-card-title-link" href={`/services/${service.slug}/`}>
                      {service.title}
                    </Link>
                  </h3>
                  <p>{service.description}</p>
                  <Link className="service-detail service-detail-link" href={`/services/${service.slug}/`}>
                    <span>Explore {service.title.toLowerCase()}</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                </article>
              ))}
            </div>

            <div className="integrity-note">
              <span className="integrity-icon" aria-hidden="true">✳</span>
              <p><strong>{siteContent.support.integrityTitle}</strong> {siteContent.support.integrityDescription}</p>
              <Link href="/contact/" className="text-link">Prepare an enquiry <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
        </section>

        <section className="pricing-teaser" aria-labelledby="services-pricing-title">
          <div className="container pricing-teaser-inner">
            <div>
              <p className="eyebrow"><span className="eyebrow-rule"></span>{siteContent.pricing.kicker}</p>
              <h2 id="services-pricing-title">
                {siteContent.pricing.freeOffer} through {siteContent.pricing.freeThrough}, then from {siteContent.pricing.rate} {siteContent.pricing.rateUnit}.
              </h2>
              <p>{siteContent.pricing.refund} {siteContent.pricing.quoteNote}</p>
            </div>
            <div className="pricing-teaser-actions">
              <Link className="button button-primary" href="/pricing/">See full pricing <span aria-hidden="true">↗</span></Link>
              <Link className="text-link" href="/contact/">Get a tailored plan <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
