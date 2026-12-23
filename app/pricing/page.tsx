import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "../../components/breadcrumbs";
import { JsonLd } from "../../components/json-ld";
import { siteContent } from "../../site-content";
import { buildPageMetadata } from "../seo";
import { buildPricingStructuredData } from "../structured-data";

const PAGE_TITLE = "Academic Coaching Pricing & 1:1 Sessions";
const PAGE_DESCRIPTION =
  "Transparent academic coaching pricing: free 15-minute 1:1 advice sessions through 30 November 2026, £10/hour from 1 December 2026 and a 50% refund promise.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/pricing/",
  imageUrl: "/og-pricing.jpg",
  imageAlt: "360 Scholar academic coaching pricing — free 15-minute session and £10 per hour from 1 December 2026"
});

export default function PricingPage() {
  const structuredData = buildPricingStructuredData(PAGE_TITLE, PAGE_DESCRIPTION);
  const pricingFaqs = siteContent.faqs.filter((faq) =>
    /session|revisions|enquire|deadline/i.test(faq.question)
  );

  return (
    <>
      <JsonLd data={structuredData} />

      <main id="main">
        <header className="subpage-hero">
          <div className="container">
            <Breadcrumbs currentPage="Pricing" />
            <p className="eyebrow"><span className="eyebrow-rule"></span>{siteContent.pricing.kicker}</p>
            <h1>{siteContent.pricing.title}</h1>
            <p className="hero-lede">{siteContent.pricing.description}</p>
          </div>
        </header>

        <section className="pricing-section section-pad" id="pricing" aria-labelledby="pricing-overview-title">
          <div className="container pricing-layout">
            <div className="pricing-copy">
              <p className="eyebrow"><span className="eyebrow-rule"></span>Transparent from the start</p>
              <h2 id="pricing-overview-title">Start with a focused advice conversation—or request a scoped quote.</h2>
              <p>{siteContent.pricing.description}</p>
              <p className="pricing-quote-note">{siteContent.pricing.quoteNote}</p>
              <Link className="text-link" href="/contact/">Ask for a tailored quote <span aria-hidden="true">↗</span></Link>
            </div>
            <aside className="price-card" aria-labelledby="price-card-title">
              <div className="price-card-top"><span>ONE-TO-ONE ADVICE</span><span className="price-mark" aria-hidden="true">✳</span></div>
              <h3 id="price-card-title">{siteContent.pricing.freeOffer}</h3>
              <p className="price-timing">Available through {siteContent.pricing.freeThrough}</p>
              <div className="price-divider"></div>
              <p className="price-from">From {siteContent.pricing.paidFrom}</p>
              <p className="price-amount"><strong>{siteContent.pricing.rate}</strong><span>{siteContent.pricing.rateUnit}</span></p>
              <p className="refund-promise">{siteContent.pricing.refund}</p>
              <Link className="button button-primary" href="/contact/?support=1%3A1%20advice%20session%20request">
                Request a session <span aria-hidden="true">↗</span>
              </Link>
            </aside>
          </div>
        </section>

        <section className="pricing-breakdown section-pad" aria-labelledby="pricing-breakdown-title">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow"><span className="eyebrow-rule"></span>How pricing works</p>
              <h2 id="pricing-breakdown-title">What is included before you decide.</h2>
            </div>
            <div className="pricing-breakdown-grid">
              <article className="breakdown-card">
                <span className="choice-index">01</span>
                <h3>1:1 Advice Sessions</h3>
                <p>Focused online guidance to clarify your brief, choose a research method, or plan next steps. Free for 15 minutes through {siteContent.pricing.freeThrough}, then from {siteContent.pricing.rate} {siteContent.pricing.rateUnit}.</p>
              </article>
              <article className="breakdown-card">
                <span className="choice-index">02</span>
                <h3>Tailored Coaching &amp; Written Feedback</h3>
                <p>Coursework planning, critical writing feedback, and chapter-by-chapter dissertation coaching are scoped around your word count, stage, and deadline—with a clear total agreed upfront.</p>
              </article>
              <article className="breakdown-card">
                <span className="choice-index">03</span>
                <h3>Fit Check &amp; 50% Refund Promise</h3>
                <p>We verify subject-specialist availability before any paid booking. {siteContent.pricing.refund}</p>
              </article>
            </div>
          </div>
        </section>

        <section className="faq-section section-pad" aria-labelledby="pricing-faq-title">
          <div className="container faq-layout">
            <div className="faq-heading">
              <p className="eyebrow"><span className="eyebrow-rule"></span>Pricing &amp; booking FAQs</p>
              <h2 id="pricing-faq-title">Questions before you book.</h2>
              <p>Need help estimating the scope for your module, project, or dissertation?</p>
              <Link className="text-link" href="/contact/">Prepare an enquiry <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="faq-list">
              {pricingFaqs.map((faq, index) => (
                <details className="faq-item" key={faq.question} open={index === 0}>
                  <summary><span>{faq.question}</span><span className="faq-plus" aria-hidden="true"></span></summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
