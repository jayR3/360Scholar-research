import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Breadcrumbs } from "../../components/breadcrumbs";
import { EnquiryForm } from "../../components/enquiry-form";
import { JsonLd } from "../../components/json-ld";
import { siteContent } from "../../site-content";
import { buildPageMetadata } from "../seo";
import { buildContactStructuredData } from "../structured-data";

const PAGE_TITLE = "Book Academic Coaching or Send an Enquiry";
const PAGE_DESCRIPTION =
  "Send an academic coaching enquiry via WhatsApp or email. Share your subject, study level and deadline to confirm fit and pricing with no obligation.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/contact/",
  imageUrl: "/og-contact.jpg",
  imageAlt: "Contact 360 Scholar — Academic coaching enquiry via WhatsApp or email"
});

export default function ContactPage() {
  const structuredData = buildContactStructuredData(PAGE_TITLE, PAGE_DESCRIPTION);

  return (
    <>
      <JsonLd data={structuredData} />

      <main id="main">
        <header className="subpage-hero">
          <div className="container">
            <Breadcrumbs currentPage="Contact" />
            <p className="eyebrow"><span className="eyebrow-rule"></span>{siteContent.contact.kicker}</p>
            <h1>{siteContent.contact.title}</h1>
            <p className="hero-lede">{siteContent.contact.description}</p>
          </div>
        </header>

        <section className="contact-section section-pad" id="contact" aria-labelledby="contact-form-title">
          <div className="container contact-grid">
            <div className="contact-copy">
              <p className="eyebrow eyebrow-light"><span className="eyebrow-rule"></span>Direct enquiry</p>
              <h2 id="contact-form-title">Tell us your subject, goal and deadline.</h2>
              <p>We review your stage and confirm subject-specialist fit, scope and pricing before you decide to book.</p>
              <div className="contact-promise"><span aria-hidden="true">✳</span><span>{siteContent.contact.promise}</span></div>
              <address className="contact-manager contact-address">
                <span>Speak with</span>
                <strong>Micheal Alabi <small>· Sales Manager</small></strong>
                <a href="https://wa.me/447535655738" target="_blank" rel="noreferrer">WhatsApp 360 Scholar <span aria-hidden="true">↗</span></a>
                <a href={`mailto:${siteContent.contact.email}`}>{siteContent.contact.email} <span aria-hidden="true">↗</span></a>
                <Link className="contact-feedback-link" href="/feedback/">Already worked with us? Rate your support <span aria-hidden="true">↗</span></Link>
              </address>
            </div>
            <Suspense fallback={<div className="contact-form">Loading enquiry form…</div>}>
              <EnquiryForm />
            </Suspense>
          </div>
        </section>

        <section className="people-section section-pad" id="people" aria-labelledby="people-title">
          <div className="container people-layout">
            <div>
              <p className="eyebrow"><span className="eyebrow-rule"></span>People before promises</p>
              <h2 id="people-title">Know who you’ll speak with and what happens next.</h2>
              <p>First, your enquiry is handled by our sales manager. Before a paid academic session, ask us to confirm who would support you, their relevant subject experience, the agreed scope and the price. We’ll check the fit before you decide.</p>
              <Link className="text-link" href="/pricing/">Review session pricing <span aria-hidden="true">↗</span></Link>
            </div>
            <article className="manager-card" aria-labelledby="manager-card-name">
              <span className="manager-initials" aria-hidden="true">MA</span>
              <span className="manager-role">YOUR FIRST POINT OF CONTACT</span>
              <h3 id="manager-card-name">Micheal Alabi</h3>
              <p>Sales Manager</p>
              <address className="contact-address">
                <a href="https://wa.me/447535655738" target="_blank" rel="noreferrer">Message Micheal on WhatsApp <span aria-hidden="true">↗</span></a>
              </address>
              <small>Subject-specialist fit is confirmed for each enquiry; no academic credentials are implied by this contact role.</small>
            </article>
          </div>
        </section>
      </main>
    </>
  );
}
