import type { Metadata } from "next";
import Link from "next/link";
import { servicePages } from "../service-pages-content";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you requested could not be found. Explore our one-to-one academic coaching services, pricing or get in touch with 360 Scholar.",
  robots: {
    index: false,
    follow: true
  }
};

export default function NotFound() {
  return (
    <main id="main">
      <section className="not-found-section section-pad" aria-labelledby="not-found-title">
        <div className="container not-found-layout">
          <div className="not-found-copy">
            <p className="eyebrow"><span className="eyebrow-rule"></span>404 · Page not found</p>
            <h1 id="not-found-title">That page isn&apos;t here—let&apos;s get you back on track.</h1>
            <p className="hero-lede">
              The link may have moved or been mistyped. You can return to the homepage, browse our one-to-one coaching services or send us a quick enquiry.
            </p>
            <div className="not-found-actions">
              <Link className="button button-primary" href="/">
                Back to homepage <span aria-hidden="true">↗</span>
              </Link>
              <Link className="button button-dark" href="/contact/">
                Send an enquiry <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>

          <aside className="not-found-card" aria-labelledby="not-found-links-title">
            <span className="catalog-label">Helpful destinations</span>
            <h2 id="not-found-links-title">Popular pages on 360 Scholar</h2>
            <ul className="not-found-list">
              {servicePages.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}/`}>
                    <span>{service.title}</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/about/">
                  <span>Meet your coach — James Success Odubia</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </li>
              <li>
                <Link href="/pricing/">
                  <span>Pricing &amp; 1:1 advice sessions</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </li>
              <li>
                <Link href="/feedback/">
                  <span>Share student feedback</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </li>
            </ul>
          </aside>
        </div>
      </section>
    </main>
  );
}
