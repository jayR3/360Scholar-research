import type { Metadata } from "next";
import Link from "next/link";
import { coachContent } from "../../coach-content";
import { Breadcrumbs } from "../../components/breadcrumbs";
import { JsonLd } from "../../components/json-ld";
import { siteContent } from "../../site-content";
import { buildPageMetadata } from "../seo";
import { buildAboutStructuredData } from "../structured-data";

export const metadata: Metadata = buildPageMetadata({
  title: coachContent.seo.title,
  description: coachContent.seo.description,
  path: "/about/",
  imageUrl: coachContent.seo.imageUrl,
  imageAlt: coachContent.seo.imageAlt,
  profile: {
    firstName: "James Success",
    lastName: "Odubia"
  }
});

export default function AboutPage() {
  const { leadCoach, enquiriesLead } = coachContent;
  const structuredData = buildAboutStructuredData(
    coachContent.seo.title,
    coachContent.seo.description
  );

  return (
    <>
      <JsonLd data={structuredData} />

      <main id="main">
        <header className="subpage-hero">
          <div className="container">
            <Breadcrumbs currentPage="About & Coach" />
            <p className="eyebrow"><span className="eyebrow-rule"></span>{coachContent.hero.kicker}</p>
            <h1>{coachContent.hero.title}</h1>
            <p className="coach-hero-role">{coachContent.hero.subtitle}</p>
            <p className="hero-lede">{coachContent.hero.lede}</p>
            <div className="service-hero-actions">
              <Link className="button button-primary" href="/contact/">
                Book a session with {leadCoach.firstName} <span aria-hidden="true">↗</span>
              </Link>
              <a
                className="text-link"
                href={leadCoach.orcidUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                ORCID: {leadCoach.orcid} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </header>

        <section className="intro-section section-pad" aria-labelledby="about-james-title">
          <div className="container">
            <div className="coach-spotlight">
              <aside className="coach-identity" aria-label="Coach summary and academic profiles">
                <div className={`coach-avatar${leadCoach.photoUrl ? " coach-avatar-photo" : ""}`}>
                  {leadCoach.photoUrl ? (
                    <img
                      src={leadCoach.photoUrl}
                      alt={leadCoach.photoAlt}
                      width={220}
                      height={220}
                      decoding="async"
                    />
                  ) : (
                    <span className="coach-monogram" aria-hidden="true">{leadCoach.initials}</span>
                  )}
                </div>
                <span className="manager-role">{leadCoach.role}</span>
                <p className="coach-identity-name">{leadCoach.name}</p>
                <p className="coach-experience-badge">{leadCoach.location}</p>

                <dl className="coach-facts">
                  {leadCoach.highlights.map((item) => (
                    <div key={item.label}>
                      <dt>{item.label}</dt>
                      <dd>{item.value}</dd>
                    </div>
                  ))}
                  <div>
                    <dt>Verified ORCID</dt>
                    <dd>
                      <a href={leadCoach.orcidUrl} target="_blank" rel="noopener noreferrer">
                        {leadCoach.orcid} ↗
                      </a>
                    </dd>
                  </div>
                </dl>

                <div className="coach-links-block">
                  <span className="catalog-label">Academic profiles</span>
                  <div className="coach-links" aria-label="Verified academic profiles">
                    {leadCoach.sameAs.map((profile) => (
                      <a key={profile.url} href={profile.url} target="_blank" rel="noopener noreferrer">
                        {profile.label} <span aria-hidden="true">↗</span>
                      </a>
                    ))}
                  </div>
                </div>
              </aside>

              <div className="coach-bio-col">
                <p className="eyebrow"><span className="eyebrow-rule"></span>About {leadCoach.firstName}</p>
                <h2 id="about-james-title">{leadCoach.headline}</h2>
                {leadCoach.bio.map((paragraph, index) => (
                  <p key={index} className="coach-bio-text">{paragraph}</p>
                ))}

                <div className="coach-specialisms">
                  <span className="catalog-label">Coaching at 360 Scholar Research</span>
                  <div className="coach-scope-grid">
                    <div>
                      <h3>Study levels supported</h3>
                      <p>{leadCoach.coachingLevels.join(" · ")}</p>
                    </div>
                    <div>
                      <h3>Coaching &amp; feedback areas</h3>
                      <p>{leadCoach.coachingSubjects.join(" · ")}</p>
                    </div>
                  </div>
                </div>

                <div className="coach-specialisms">
                  <span className="catalog-label">Research &amp; expertise areas</span>
                  <ul className="coach-tags">
                    {leadCoach.expertiseAreas.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="people-section section-pad" aria-labelledby="credentials-heading">
          <div className="container">
            <div className="section-heading heading-split">
              <div>
                <p className="eyebrow"><span className="eyebrow-rule"></span>Academic background</p>
                <h2 id="credentials-heading">Education, distinctions &amp; research roles.</h2>
              </div>
              <p className="section-intro">
                Active doctoral training, UK dissertation supervision and empirical research leadership—so coaching is grounded in real scholarly practice.
              </p>
            </div>

            <div className="credentials-grid">
              <div className="credentials-col">
                <article className="credential-card">
                  <span className="catalog-label">Education</span>
                  <h3>Academic qualifications</h3>
                  <ul className="credential-list">
                    {leadCoach.education.map((edu) => (
                      <li key={edu.credential}>
                        <strong>{edu.credential}</strong>
                        <span>{edu.institution}</span>
                      </li>
                    ))}
                  </ul>
                </article>

                <article className="credential-card">
                  <span className="catalog-label">Scholarships &amp; distinctions</span>
                  <h3>Awards &amp; leadership</h3>
                  <ul className="coach-tags">
                    {leadCoach.distinctions.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              </div>

              <article className="credential-card">
                <span className="catalog-label">Academic &amp; professional roles</span>
                <h3>Teaching, advising &amp; research leadership</h3>
                <ul className="credential-list">
                  {leadCoach.roles.map((role) => (
                    <li key={`${role.title}-${role.organisation}`}>
                      <strong>{role.title}</strong>
                      <span>{role.organisation}</span>
                      {role.detail && <small>{role.detail}</small>}
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="approach-section section-pad" aria-labelledby="publications-heading">
          <div className="container">
            <div className="section-heading heading-split">
              <div>
                <p className="eyebrow eyebrow-light"><span className="eyebrow-rule"></span>Published scholarship</p>
                <h2 id="publications-heading" className="service-dark-heading">
                  Selected publications ({leadCoach.publicationsSummary}).
                </h2>
              </div>
              <p className="section-intro service-dark-intro">
                Peer-reviewed research spanning public health, UK university student mental health, epidemiology and health promotion—including open-access studies indexed in Wiley and PubMed Central.
              </p>
            </div>

            <ol className="publications-list">
              {leadCoach.publications.map((pub) => (
                <li className="publication-item" key={pub.number}>
                  <span className="step-number">{pub.number}</span>
                  <div className="publication-body">
                    <h3>{pub.title}</h3>
                    <p className="publication-venue">
                      {pub.venue}{pub.year ? ` · ${pub.year}` : ""}
                    </p>
                    {pub.links && pub.links.length > 0 && (
                      <div className="publication-links">
                        {pub.links.map((link) => (
                          <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">
                            {link.label} <span aria-hidden="true">↗</span>
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="intro-section section-pad" aria-labelledby="booking-team-title">
          <div className="container people-layout">
            <div>
              <p className="eyebrow"><span className="eyebrow-rule"></span>Enquiries &amp; booking</p>
              <h2 id="booking-team-title">Direct scheduling before you commit.</h2>
              <p>{enquiriesLead.summary}</p>
              <div className="coach-actions">
                <Link className="button button-primary" href="/contact/">
                  Book a session with {leadCoach.firstName} <span aria-hidden="true">↗</span>
                </Link>
                <Link className="text-link" href="/pricing/">
                  See session pricing <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
            <aside className="manager-card" aria-label="Sales Manager contact">
              <div className="manager-initials" aria-hidden="true">{enquiriesLead.initials}</div>
              <span className="manager-role">{enquiriesLead.role}</span>
              <h3>{enquiriesLead.name}</h3>
              <p>360 Scholar Research &amp; Learning</p>
              <address className="contact-address">
                <a href="https://wa.me/447535655738" target="_blank" rel="noreferrer">
                  Message on WhatsApp <span aria-hidden="true">↗</span>
                </a>
              </address>
              <small>Or email {siteContent.contact.email} for session enquiries.</small>
            </aside>
          </div>
        </section>
      </main>
    </>
  );
}
