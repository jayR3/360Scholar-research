import Image from "next/image";
import Link from "next/link";
import { siteContent } from "../site-content";

type SocialId = (typeof siteContent.footer.socials)[number]["id"];

function SocialIcon({ id }: { id: SocialId }) {
  switch (id) {
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.22 8.22C14.37 8.22 13.48 9.24 13.01 9.98V8.5H9.64C9.68 9.48 9.64 19.5 9.64 19.5H13.01V13.36C13.01 13.03 13.04 12.7 13.14 12.46C13.4 11.8 14.01 11.12 15.03 11.12C16.36 11.12 17.07 12.13 17.07 13.62V19.5H20.44V13.02Z" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M13.5 21V12.8H16.25L16.67 9.6H13.5V7.56C13.5 6.63 13.76 6 15.09 6H16.78V3.14C16.49 3.1 15.48 3.01 14.31 3.01C11.87 3.01 10.2 4.5 10.2 7.24V9.6H7.44V12.8H10.2V21H13.5Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "tiktok":
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M19.59 6.69A4.83 4.83 0 0 1 16.01 5.05A4.83 4.83 0 0 1 14.8 2H11.55V15.67A2.89 2.89 0 0 1 8.67 18.55A2.89 2.89 0 0 1 5.78 15.67A2.89 2.89 0 0 1 8.67 12.78C8.97 12.78 9.26 12.83 9.53 12.92V9.58A6.24 6.24 0 0 0 8.67 9.52A6.16 6.16 0 0 0 2.5 15.67A6.16 6.16 0 0 0 8.67 21.82A6.16 6.16 0 0 0 14.82 15.67V8.73A8.16 8.16 0 0 0 19.59 10.26V6.69Z" />
        </svg>
      );
  }
}

/** Shared site footer rendered across all pages. */
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <Link className="brand brand-footer" href="/" aria-label="360 Scholar Research Support home">
            <Image src="/360scholar-mark.svg" alt="" width={38} height={38} className="brand-mark" />
            <span className="brand-copy">
              <strong><span>{siteContent.brand.first}</span><span>{siteContent.brand.second}</span></strong>
              <small>{siteContent.brand.division}</small>
            </span>
          </Link>
          <p className="footer-tagline">{siteContent.footer.tagline}</p>
          <p className="footer-note">{siteContent.footer.note}</p>
          <div className="footer-socials" aria-label="Social media">
            {siteContent.footer.socials.map((social) => {
              const href = social.url.trim();
              if (href) {
                return (
                  <a
                    key={social.id}
                    className="footer-social-btn"
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`360 Scholar on ${social.label}`}
                    title={social.label}
                  >
                    <SocialIcon id={social.id} />
                  </a>
                );
              }
              return (
                <a
                  key={social.id}
                  className="footer-social-btn footer-social-pending"
                  aria-label={`${social.label} (link coming soon)`}
                  aria-disabled="true"
                  title={`${social.label} — coming soon`}

                >
                  <SocialIcon id={social.id} />
                </a>
              );
            })}
          </div>
        </div>

        <nav className="footer-col" aria-label="Coaching services">
          <h2 className="footer-heading">Services</h2>
          <ul className="footer-list">
            <li><Link href="/services/dissertation-coaching/">Dissertation coaching</Link></li>
            <li><Link href="/services/methods-and-analysis/">Methods &amp; analysis</Link></li>
            <li><Link href="/services/academic-writing-feedback/">Academic writing feedback</Link></li>
            <li><Link href="/services/coursework-strategy/">Coursework strategy</Link></li>
          </ul>
        </nav>

        <nav className="footer-col" aria-label="Explore and connect">
          <h2 className="footer-heading">Explore</h2>
          <ul className="footer-list">
            <li><Link href="/about/">About &amp; coach</Link></li>
            <li><Link href="/pricing/">{siteContent.nav.pricing}</Link></li>
            <li><Link href="/#approach">{siteContent.nav.approach}</Link></li>
            <li><Link href="/#faq">{siteContent.nav.faq}</Link></li>
            <li><Link href="/contact/">Get in touch</Link></li>
            <li><Link href="/feedback/">Student feedback</Link></li>
          </ul>
        </nav>

        <div className="footer-col">
          <h2 className="footer-heading">Contact</h2>
          <ul className="footer-list">
            <li><a href={`mailto:${siteContent.contact.email}`}>{siteContent.contact.email}</a></li>
            <li>
              <a href="https://wa.me/447535655738" target="_blank" rel="noopener noreferrer">
                WhatsApp enquiry <span aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
          <p className="footer-parent-link">
            Part of{" "}
            <a href="https://www.360scholar.org/" target="_blank" rel="noopener">
              {siteContent.footer.parentLabel} <span aria-hidden="true">↗</span>
            </a>
          </p>
        </div>
      </div>

      <div className="container footer-bottom">
        <div className="footer-bottom-left">
          <span className="footer-copyright">© {new Date().getFullYear()} {siteContent.footer.copyright}</span>
          <nav className="footer-legal-links" aria-label="Legal">
            <Link href="/privacy-policy/">Privacy Policy</Link>
            <Link href="/terms-and-conditions/">Terms &amp; Conditions</Link>
          </nav>
        </div>
        <p className="footer-chat-privacy">
          Live chat is provided by Tidio; chat messages and related interaction data may be processed by Tidio.{" "}
          <a href="https://www.tidio.com/privacy-policy/" target="_blank" rel="noreferrer">Read Tidio&apos;s privacy policy</a>.
        </p>
      </div>
    </footer>
  );
}
