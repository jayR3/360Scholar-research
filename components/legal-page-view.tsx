import Link from "next/link";
import type { LegalDocument } from "../legal-content";
import { siteContent } from "../site-content";
import { Breadcrumbs } from "./breadcrumbs";

type LegalPageViewProps = {
  doc: LegalDocument;
};

/** Shared accessible layout for legal & policy pages with sticky table of contents. */
export function LegalPageView({ doc }: LegalPageViewProps) {
  return (
    <main id="main">
      <header className="subpage-hero">
        <div className="container">
          <Breadcrumbs currentPage={doc.breadcrumbLabel} />
          <p className="eyebrow"><span className="eyebrow-rule"></span>{doc.kicker}</p>
          <h1>{doc.title}</h1>
          <p className="hero-lede">{doc.summary}</p>
          <p className="legal-meta">
            <span>Last updated: <strong>{doc.lastUpdated}</strong></span>
            {doc.effectiveDate && (
              <>
                <span aria-hidden="true">·</span>
                <span>Effective: <strong>{doc.effectiveDate}</strong></span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <a href={`mailto:${siteContent.contact.email}`}>{siteContent.contact.email}</a>
          </p>
        </div>
      </header>

      <section className="legal-section section-pad" aria-label={doc.title}>
        <div className="container legal-layout">
          <aside className="legal-toc" aria-label="On this page">
            <span className="catalog-label">Contents</span>
            <ol>
              {doc.sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{section.heading}</a>
                </li>
              ))}
            </ol>
            <div className="legal-toc-footer">
              <Link className="text-link" href={doc.companion.href}>
                {doc.companion.label} <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </aside>

          <article className="legal-prose">
            {doc.isDraft && (
              <div className="legal-draft-banner" role="note">
                <strong>Document pending final copy.</strong> This page layout is ready—final policy wording will be published here once confirmed. For immediate questions, email{" "}
                <a href={`mailto:${siteContent.contact.email}`}>{siteContent.contact.email}</a>.
              </div>
            )}

            {doc.sections.map((section) => (
              <section className="legal-block" id={section.id} key={section.id} aria-labelledby={`${section.id}-title`}>
                <h2 id={`${section.id}-title`}>{section.heading}</h2>
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul>
                    {section.bullets.map((bullet, index) => (
                      <li key={index}>{bullet}</li>
                    ))}
                  </ul>
                )}
                {section.afterBullets?.map((paragraph, index) => (
                  <p key={`after-${index}`}>{paragraph}</p>
                ))}
                {section.note && <p className="legal-block-note">{section.note}</p>}
              </section>
            ))}

            <div className="legal-contact-box">
              <h2>Questions about this document?</h2>
              <p>
                Contact 360 Scholar Research &amp; Learning at{" "}
                <a href={`mailto:${siteContent.contact.email}`}>{siteContent.contact.email}</a>{" "}
                or visit our <Link href="/contact/">Contact page</Link>.
              </p>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
