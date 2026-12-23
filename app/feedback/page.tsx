import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "../../components/breadcrumbs";
import { JsonLd } from "../../components/json-ld";
import { TestimonialForm } from "../../components/testimonial-form";
import { buildPageMetadata } from "../seo";
import { buildFeedbackStructuredData } from "../structured-data";

const PAGE_TITLE = "Share Student Feedback & Reviews";
const PAGE_DESCRIPTION =
  "Share a written or video review of your 360 Scholar academic coaching or research support session via WhatsApp, with full control over publication privacy.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/feedback/",
  imageUrl: "/og-feedback.jpg",
  imageAlt: "360 Scholar student feedback — private by default, reviewed with your permission"
});

export default function FeedbackPage() {
  const structuredData = buildFeedbackStructuredData(PAGE_TITLE, PAGE_DESCRIPTION);

  return (
    <>
      <JsonLd data={structuredData} />

      <main id="main">
        <header className="subpage-hero">
          <div className="container">
            <Breadcrumbs currentPage="Feedback" />
            <p className="eyebrow"><span className="eyebrow-rule"></span>Student feedback</p>
            <h1>Tell us what helped.</h1>
            <p className="hero-lede">
              Share a written review, rate the specialist who supported you and tell us your study area. Nothing is published automatically.
            </p>
          </div>
        </header>

        <section className="feedback-section section-pad" id="feedback" aria-labelledby="feedback-how-title">
          <div className="container feedback-layout">
            <div className="feedback-copy">
              <p className="eyebrow"><span className="eyebrow-rule"></span>Your review</p>
              <h2 id="feedback-how-title">How feedback works.</h2>
              <p>Feedback opens as a WhatsApp draft for you to review and send. You remain in complete control of what is shared.</p>
              <aside className="feedback-note" aria-label="Publication privacy">
                <strong>Your choice matters.</strong>
                <span>We never publish a review automatically. You can leave publication permission unticked, and we’ll ask before using identifying details.</span>
              </aside>
              <p className="video-note"><strong>Prefer video?</strong> Open WhatsApp from the form, then attach your video before sending. Please keep names, student IDs and assessment documents out of the recording.</p>
              <p><Link className="text-link" href="/contact/">Need another session? Contact us <span aria-hidden="true">↗</span></Link></p>
            </div>
            <TestimonialForm />
          </div>
        </section>
      </main>
    </>
  );
}
