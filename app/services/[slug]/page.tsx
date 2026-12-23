import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "../../../components/breadcrumbs";
import { JsonLd } from "../../../components/json-ld";
import { getServiceBySlug, servicePages } from "../../../service-pages-content";
import { siteContent } from "../../../site-content";
import { buildPageMetadata } from "../../seo";
import { buildServicePageStructuredData } from "../../structured-data";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return {};
  }

  return buildPageMetadata({
    title: service.seo.title,
    description: service.seo.description,
    path: `/services/${service.slug}/`,
    imageUrl: service.seo.imageUrl,
    imageAlt: service.seo.imageAlt
  });
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const structuredData = buildServicePageStructuredData(service);
  const contactHref = `/contact/?support=${encodeURIComponent(service.supportOption)}`;
  const relatedServices = servicePages.filter((item) => item.slug !== service.slug);

  return (
    <>
      <JsonLd data={structuredData} />

      <main id="main">
        <header className="subpage-hero service-hero">
          <div className="container">
            <Breadcrumbs
              parents={[{ label: "Services", href: "/services/" }]}
              currentPage={service.shortTitle}
            />
            <p className="eyebrow"><span className="eyebrow-rule"></span>{service.hero.kicker}</p>
            <h1>{service.hero.headline}</h1>
            <p className="hero-lede">{service.hero.lede}</p>
            <div className="service-hero-actions">
              <Link className="button button-primary" href={contactHref}>
                {service.hero.primaryCta} <span aria-hidden="true">↗</span>
              </Link>
              <Link className="text-link" href="/pricing/">
                View session pricing <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <ul className="service-highlights" aria-label="Key highlights">
              {service.hero.highlights.map((highlight) => (
                <li key={highlight}>
                  <i aria-hidden="true">✓</i> {highlight}
                </li>
              ))}
            </ul>
          </div>
        </header>

        <section className="intro-section section-pad" aria-labelledby="when-heading">
          <div className="container">
            <div className="section-heading heading-split">
              <div>
                <p className="eyebrow"><span className="eyebrow-rule"></span>When students reach out</p>
                <h2 id="when-heading">{service.whenToReachOut.heading}</h2>
              </div>
              <p className="section-intro">{service.whenToReachOut.intro}</p>
            </div>
            <div className="service-scenarios-grid">
              {service.whenToReachOut.scenarios.map((scenario, index) => (
                <article className="scenario-card" key={scenario.title}>
                  <span className="choice-index">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{scenario.title}</h3>
                  <p>{scenario.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="approach-section section-pad" aria-labelledby="cover-heading">
          <div className="container">
            <div className="section-heading heading-split">
              <div>
                <p className="eyebrow eyebrow-light"><span className="eyebrow-rule"></span>Coaching focus areas</p>
                <h2 id="cover-heading" className="service-dark-heading">{service.whatWeCover.heading}</h2>
              </div>
              <p className="section-intro service-dark-intro">{service.whatWeCover.intro}</p>
            </div>

            <div className="service-cover-grid">
              {service.whatWeCover.items.map((item) => (
                <article className="service-cover-card" key={item.number}>
                  <span className="step-number">{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>

            <aside className="coaching-example" aria-labelledby="service-example-title">
              <div className="example-heading">
                <span className="catalog-label">An illustrative session</span>
                <span className="example-stamp">COACHING, NOT A SUBMISSION</span>
              </div>
              <h3 id="service-example-title">{service.workedExample.title}</h3>
              <div className="example-flow">
                {service.workedExample.steps.map((step) => (
                  <div key={step.label}>
                    <span>{step.label}</span>
                    <p>{step.text}</p>
                  </div>
                ))}
              </div>
              <p className="example-note">{service.workedExample.note}</p>
            </aside>
          </div>
        </section>

        <section className="arms-section section-pad" aria-labelledby="integrity-boundary-heading">
          <div className="container">
            <div className="section-heading heading-split">
              <div>
                <p className="eyebrow"><span className="eyebrow-rule"></span>Academic integrity boundary</p>
                <h2 id="integrity-boundary-heading">Coaching that keeps your work <em>unmistakably yours</em>.</h2>
              </div>
              <p className="section-intro">
                {siteContent.support.integrityDescription}
              </p>
            </div>

            <div className="integrity-split">
              <article className="integrity-col integrity-col-do">
                <h3>What we do together</h3>
                <ul>
                  {service.integrityBoundary.doList.map((point) => (
                    <li key={point}><span className="integrity-mark" aria-hidden="true">✓</span>{point}</li>
                  ))}
                </ul>
              </article>
              <article className="integrity-col integrity-col-dont">
                <h3>What we never do</h3>
                <ul>
                  {service.integrityBoundary.dontList.map((point) => (
                    <li key={point}><span className="integrity-mark" aria-hidden="true">✕</span>{point}</li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="pricing-teaser" aria-labelledby="service-pricing-title">
          <div className="container pricing-teaser-inner">
            <div>
              <p className="eyebrow"><span className="eyebrow-rule"></span>{siteContent.pricing.kicker}</p>
              <h2 id="service-pricing-title">
                {siteContent.pricing.freeOffer} through {siteContent.pricing.freeThrough}, then from {siteContent.pricing.rate} {siteContent.pricing.rateUnit}.
              </h2>
              <p>{siteContent.pricing.refund} {siteContent.pricing.quoteNote}</p>
            </div>
            <div className="pricing-teaser-actions">
              <Link className="button button-primary" href={contactHref}>
                {service.hero.primaryCta} <span aria-hidden="true">↗</span>
              </Link>
              <Link className="text-link" href="/pricing/">Full pricing details <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
        </section>

        <section className="faq-section section-pad" id="faq" aria-labelledby="service-faq-title">
          <div className="container faq-layout">
            <div className="faq-heading">
              <p className="eyebrow"><span className="eyebrow-rule"></span>Service FAQs</p>
              <h2 id="service-faq-title">Questions about {service.shortTitle.toLowerCase()}.</h2>
              <p>Still unsure whether this fits your stage, subject or deadline? Tell us briefly and we will confirm fit before you commit.</p>
              <Link className="text-link" href={contactHref}>Prepare an enquiry <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="faq-list">
              {service.faqs.map((faq, index) => (
                <details className="faq-item" key={faq.question} open={index === 0}>
                  <summary><span>{faq.question}</span><span className="faq-plus" aria-hidden="true"></span></summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="related-services-section section-pad" aria-labelledby="related-services-title">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow"><span className="eyebrow-rule"></span>Explore other support</p>
              <h2 id="related-services-title">Other ways we coach ambitious students.</h2>
            </div>
            <div className="related-services-grid">
              {relatedServices.map((other) => (
                <article className="breakdown-card related-service-card" key={other.slug}>
                  <span className="choice-index">{other.number}</span>
                  <h3>
                    <Link href={`/services/${other.slug}/`}>{other.title}</Link>
                  </h3>
                  <p>{other.seo.ogSubtitle}</p>
                  <Link className="text-link" href={`/services/${other.slug}/`}>
                    Learn more <span aria-hidden="true">↗</span>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
