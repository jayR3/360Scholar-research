"use client";

import { useState } from "react";
import { siteContent } from "../site-content";

export function PromoBanner() {
  const [visible, setVisible] = useState(true);

  if (!siteContent.promo.enabled || !visible) return null;

  return (
    <aside className="promo-bar" aria-label="Current offer">
      <div className="promo-inner container">
        <span className="promo-spark" aria-hidden="true">✳</span>
        <span className="promo-label">{siteContent.promo.label}</span>
        <span className="promo-message">{siteContent.promo.message}</span>
        <a href="/contact/" className="promo-link">
          {siteContent.promo.linkText}
          <span aria-hidden="true">↗</span>
        </a>
        <button className="promo-close" type="button" aria-label="Dismiss offer" onClick={() => setVisible(false)}>×</button>
      </div>
    </aside>
  );
}
