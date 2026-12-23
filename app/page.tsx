import type { Metadata } from "next";
import Link from "next/link";
import { HeroPromiseStrip } from "../components/hero-promise-strip";
import { JsonLd } from "../components/json-ld";
import { SupportFinder } from "../components/support-finder";
import { coachContent } from "../coach-content";
import { siteContent } from "../site-content";
import { buildPageMetadata } from "./seo";
import { buildHomeStructuredData } from "./structured-data";

export const metadata: Metadata = buildPageMetadata({
  title: siteContent.seo.title,
  description: siteContent.seo.description,
  path: "/",
  useRootTitle: true
});

export default function HomePage() {
  const structuredData = buildHomeStructuredData();

  return (
    <>
      <JsonLd data={structuredData} />

      <main id="main">
        <section className="hero section-pad" id="top">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-rule"></span>{siteContent.hero.kicker}</p>
              <h1>{siteContent.hero.title}</h1>
              <p className="hero-lede">{siteContent.hero.description}</p>
              <div className="hero-actions">
                <Link className="button button-primary" href="/contact/">{siteContent.hero.primaryCta} <span aria-hidden="true">↗</span></Link>
                <a className="text-link" href="#support">{siteContent.hero.secondaryCta} <span aria-hidden="true">↓</span></a>
              </div>
              <p className="hero-cta-hint">{siteContent.hero.ctaHint}</p>
              <div className="hero-points" aria-label="Our principles">
                <span><i aria-hidden="true">✓</i> {siteContent.hero.pointOne}</span>
                <span><i aria-hidden="true">✓</i> {siteContent.hero.pointTwo}</span>
              </div>
            </div>

            <div className="hero-visual">
              <picture>
                <source
                  type="image/webp"
                  srcSet="/research-consultation-hero-640.webp 640w, /research-consultation-hero-960.webp 960w, /research-consultation-hero-1200.webp 1200w"
                  sizes="(max-width: 760px) 100vw, 52vw"
                />
                <img
                  src="/research-consultation-hero-1200.jpg"
                  srcSet="/research-consultation-hero-640.jpg 640w, /research-consultation-hero-960.jpg 960w, /research-consultation-hero-1200.jpg 1200w"
                  sizes="(max-width: 760px) 100vw, 52vw"
                  alt={siteContent.hero.imageAlt}
                  width={1200}
                  height={800}
                  fetchPriority="high"
                  decoding="async"
                />
              </picture>
              <div className="hero-image-shade" aria-hidden="true"></div>
              <div className="hero-note">
                <span className="note-icon" aria-hidden="true">✳</span>
                <div><strong>{siteContent.hero.noteTitle}</strong><span>{siteContent.hero.noteSubtitle}</span></div>
                <span className="note-arrow" aria-hidden="true">↗</span>
              </div>
              <div className="image-caption"><span className="caption-dot"></span>{siteContent.hero.imageCaption}</div>
            </div>
          </div>
          <HeroPromiseStrip items={[siteContent.hero.bottomOne, siteContent.hero.bottomTwo, siteContent.hero.bottomThree]} />
        </section>

        <section className="intro-section section-pad" id="support">
          <div className="container">
            <div className="section-heading heading-split">
              <div>
                <p className="eyebrow"><span className="eyebrow-rule"></span>{siteContent.support.kicker}</p>
                <h2>{siteContent.support.title} <em>{siteContent.support.emphasis}</em></h2>
              </div>
              <p className="section-intro">{siteContent.support.description}</p>
            </div>

            <SupportFinder />

            <div className="services-grid">
              {siteContent.services.map((service) => (
                <article className="service-card" key={service.number}>
                  <div className="service-card-top"><span className="service-number">{service.number}</span><span className="service-tag">{service.tag}</span></div>
                  <div className="service-glyph" aria-hidden="true">✳</div>
                  <h3>
                    <Link className="service-card-title-link" href={`/services/${service.slug}/`}>
                      {service.title}
                    </Link>
                  </h3>
                  <p>{service.description}</p>
                  <Link className="service-detail service-detail-link" href={`/services/${service.slug}/`}>
                    <span>{service.detail}</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                </article>
              ))}
            </div>
            <div className="support-catalog" aria-labelledby="catalog-title">
              <div className="catalog-intro">
                <span className="catalog-label">A broad starting point</span>
                <h3 id="catalog-title">Support by subject and study level</h3>
                <p>Tell us your exact programme and question. We’ll confirm whether the right subject expertise is available before you book.</p>
              </div>
              <div className="subject-groups">
                {siteContent.subjects.map((group) => (
                  <div className="subject-group" key={group.name}>
                    <h4>{group.name}</h4>
                    <p>{group.areas.join(" · ")}</p>
                  </div>
                ))}
              </div>
              <div className="study-levels">
                <strong>Study levels</strong>
                <p>{siteContent.studyLevels.join(" · ")}</p>
              </div>
            </div>
            <div className="integrity-note">
              <span className="integrity-icon" aria-hidden="true">✳</span>
              <p><strong>{siteContent.support.integrityTitle}</strong> {siteContent.support.integrityDescription}</p>
              <a href="#approach" className="text-link">{siteContent.support.integrityLink} <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>

        <section className="approach-section section-pad" id="approach">
          <div className="container approach-layout">
            <div className="approach-heading">
              <p className="eyebrow eyebrow-light"><span className="eyebrow-rule"></span>{siteContent.approach.kicker}</p>
              <h2>{siteContent.approach.title}</h2>
              <p>{siteContent.approach.description}</p>
              <Link className="button button-light" href="/contact/">{siteContent.approach.cta} <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="steps-list">
              {siteContent.steps.map((step) => (
                <article className="approach-step" key={step.number}>
                  <span className="step-number">{step.number}</span>
                  <div><h3>{step.title}</h3><p>{step.description}</p></div>
                  <span className="step-marker" aria-hidden="true">↗</span>
                </article>
              ))}
            </div>
            <aside className="coaching-example" aria-labelledby="example-title">
              <div className="example-heading">
                <span className="catalog-label">An illustrative example</span>
                <span className="example-stamp">COACHING, NOT A SUBMISSION</span>
              </div>
              <h3 id="example-title">Turning “critically evaluate” into a workable plan</h3>
              <div className="example-flow">
                <div><span>01 · Clarify</span><p>Identify what the question asks you to judge and which criteria matter.</p></div>
                <div><span>02 · Compare</span><p>Bring together evidence that supports different interpretations and note its limits.</p></div>
                <div><span>03 · Build your view</span><p>Choose a reasoned position, then write the argument in your own words and cite your sources.</p></div>
              </div>
              <p className="example-note">This generic example shows the kind of thinking a coaching session can support. It is not a client sample or text to submit.</p>
            </aside>
          </div>
        </section>

        <section className="home-coach-section section-pad" aria-labelledby="home-coach-title">
          <div className="container home-coach-card">
            <div className="home-coach-avatar-col">
              <div className={`coach-avatar coach-avatar-compact${coachContent.leadCoach.photoUrl ? " coach-avatar-photo" : ""}`}>
                {coachContent.leadCoach.photoUrl ? (
                  <img
                    src={coachContent.leadCoach.photoUrl}
                    alt={coachContent.leadCoach.photoAlt}
                    width={160}
                    height={160}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <span className="coach-monogram" aria-hidden="true">{coachContent.leadCoach.initials}</span>
                )}
              </div>
              <span className="coach-experience-pill">{coachContent.leadCoach.experienceBadge}</span>
              <a
                className="home-coach-orcid"
                href={coachContent.leadCoach.orcidUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                ORCID: {coachContent.leadCoach.orcid} ↗
              </a>
            </div>
            <div className="home-coach-copy">
              <p className="eyebrow"><span className="eyebrow-rule"></span>Meet your dedicated research coach</p>
              <h2 id="home-coach-title">{coachContent.leadCoach.name} — PhD Researcher &amp; Research Coach</h2>
              <p>{coachContent.leadCoach.shortBio}</p>
              <ul className="coach-tags">
                {coachContent.leadCoach.expertiseAreas.slice(0, 6).map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <div className="coach-actions">
                <Link className="button button-dark" href="/about/">
                  Read {coachContent.leadCoach.firstName}&apos;s profile &amp; credentials <span aria-hidden="true">↗</span>
                </Link>
                <Link className="text-link" href="/contact/">
                  Book a session with {coachContent.leadCoach.firstName} <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="pricing-cards-section section-pad" id="pricing" aria-labelledby="home-pricing-title">
          <div className="container">
            <div className="section-heading heading-centered">
              <p className="eyebrow"><span className="eyebrow-rule"></span>{siteContent.pricing.kicker}</p>
              <h2 id="home-pricing-title">Choose the support that fits your next step.</h2>
              <p className="section-intro">{siteContent.pricing.description}</p>
            </div>
            <div className="pricing-options-grid">
              {siteContent.pricing.options.map((option) => (
                <article className={`pricing-option-card${option.featured ? " pricing-option-featured" : ""}`} key={option.title}>
                  <span className="pricing-option-label">{option.label}</span>
                  <h3>{option.title}</h3>
                  <p className="pricing-option-price">{option.price}</p>
                  <p>{option.description}</p>
                  <Link className="text-link" href={`/contact/?support=${encodeURIComponent(option.supportOption)}`}>
                    {option.linkText} <span aria-hidden="true">↗</span>
                  </Link>
                </article>
              ))}
            </div>
            <p className="pricing-options-note">{siteContent.pricing.note} {siteContent.pricing.guarantee}</p>
          </div>
        </section>

        <section className="pricing-teaser" aria-labelledby="pricing-teaser-title">
          <div className="container pricing-teaser-inner">
            <div>
              <p className="eyebrow"><span className="eyebrow-rule"></span>{siteContent.pricing.kicker}</p>
              <h2 id="pricing-teaser-title">
                One-to-one advice starts at {siteContent.pricing.rate} {siteContent.pricing.rateUnit}.
              </h2>
              <p>{siteContent.pricing.refund} {siteContent.pricing.quoteNote}</p>
            </div>
            <div className="pricing-teaser-actions">
              <Link className="button button-primary" href="/pricing/">See full pricing &amp; details <span aria-hidden="true">↗</span></Link>
              <Link className="text-link" href="/contact/?support=1%3A1%20advice%20session%20request">Request a session <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
        </section>

        <section className="faq-section section-pad" id="faq">
          <div className="container faq-layout">
            <div className="faq-heading">
              <p className="eyebrow"><span className="eyebrow-rule"></span>{siteContent.faq.kicker}</p>
              <h2>{siteContent.faq.title}</h2>
              <p>{siteContent.faq.description}</p>
              <Link className="text-link" href="/contact/">{siteContent.faq.cta} <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="faq-list">
              {siteContent.faqs.map((faq, index) => (
                <details className="faq-item" key={faq.question} open={index === 0}>
                  <summary><span>{faq.question}</span><span className="faq-plus" aria-hidden="true"></span></summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="home-cta section-pad" aria-labelledby="home-cta-title">
          <div className="container home-cta-layout">
            <div>
              <p className="eyebrow eyebrow-light"><span className="eyebrow-rule"></span>{siteContent.contact.kicker}</p>
              <h2 id="home-cta-title">{siteContent.contact.title}</h2>
              <p>{siteContent.contact.description}</p>
              <div className="contact-promise"><span aria-hidden="true">✳</span><span>{siteContent.contact.promise}</span></div>
            </div>
            <div className="home-cta-card">
              <span className="manager-role">READY WHEN YOU ARE</span>
              <h3>Prepare an enquiry or speak with our team</h3>
              <p>Confirm subject-specialist fit, scope and pricing before any paid work begins.</p>
              <div className="home-cta-actions">
                <Link className="button button-primary" href="/contact/">Request a quote <span aria-hidden="true">↗</span></Link>
                <a className="button button-light" href="https://wa.me/447535655738" target="_blank" rel="noreferrer">
                  WhatsApp Micheal Alabi <span aria-hidden="true">↗</span>
                </a>
              </div>
              <div className="home-cta-links">
                <a href={`mailto:${siteContent.contact.email}`}>{siteContent.contact.email}</a>
                <Link href="/feedback/">Already worked with us? Rate your support ↗</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
