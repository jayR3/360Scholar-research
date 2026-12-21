"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { siteContent } from "../site-content";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" href="/" aria-label="360 Scholar Research & Learning home" onClick={() => setMenuOpen(false)}>
          <Image src="/360scholar-mark.svg" alt="" width={44} height={44} className="brand-mark" />
          <span className="brand-copy">
            <strong><span>{siteContent.brand.first}</span><span>{siteContent.brand.second}</span></strong>
            <small>{siteContent.brand.division}</small>
          </span>
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-nav"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span><span></span>
        </button>

        <nav className={`primary-nav${menuOpen ? " nav-open" : ""}`} id="primary-nav" aria-label="Main navigation">
          <Link
            href="/services/"
            aria-current={pathname.startsWith("/services") ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {siteContent.nav.support}
          </Link>
          <Link
            href="/about/"
            aria-current={pathname.startsWith("/about") ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            About
          </Link>
          <Link
            href="/pricing/"
            aria-current={pathname.startsWith("/pricing") ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {siteContent.nav.pricing}
          </Link>
          <Link href="/#faq" onClick={() => setMenuOpen(false)}>{siteContent.nav.faq}</Link>
          <a className="nav-secondary" href="https://www.360scholar.org/" target="_blank" rel="noopener">
            {siteContent.nav.publishing}
          </a>
          <Link
            className="button button-small button-dark nav-cta"
            href="/contact/"
            aria-current={pathname.startsWith("/contact") ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {siteContent.nav.cta} <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
