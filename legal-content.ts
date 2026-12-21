export type LegalSection = {
  id: string;
  heading: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
  afterBullets?: readonly string[];
  note?: string;
};

export type LegalDocument = {
  slug: "privacy-policy" | "terms-and-conditions";
  breadcrumbLabel: string;
  kicker: string;
  title: string;
  summary: string;
  lastUpdated: string;
  effectiveDate?: string;
  /** ISO date string (YYYY-MM-DD) used in Schema.org dateModified and sitemap. */
  lastUpdatedIso?: string;
  /** Flip to false once the final legal text is populated so search engines index the page. */
  isDraft: boolean;
  seo: {
    title: string;
    description: string;
    imageUrl: string;
    imageAlt: string;
  };
  companion: {
    label: string;
    href: string;
  };
  sections: readonly LegalSection[];
};

export const privacyPolicyDoc: LegalDocument = {
  slug: "privacy-policy",
  breadcrumbLabel: "Privacy Policy",
  kicker: "RESEARCH.360SCHOLAR.ORG",
  title: "Privacy Policy",
  summary:
    "How 360 Scholar Research collects, uses, stores and protects personal information when you visit research.360scholar.org, submit an enquiry or use our academic coaching services.",
  lastUpdated: "1 December 2026",
  effectiveDate: "1 December 2026",
  lastUpdatedIso: "2026-12-01",
  isDraft: false,
  seo: {
    title: "Privacy Policy",
    description:
      "Read the 360 Scholar Research Privacy Policy explaining how enquiry details, student reviews, Tidio live chat and personal data are handled.",
    imageUrl: "/og-privacy-policy.jpg",
    imageAlt: "360 Scholar Research — Privacy Policy"
  },
  companion: {
    label: "Read our Terms & Conditions",
    href: "/terms-and-conditions/"
  },
  sections: [
    {
      id: "who-we-are",
      heading: "1. Who We Are",
      paragraphs: [
        "360 Scholar Research is an academic coaching and support service operated under the 360 Scholar group (360scholar.org). Our coaching service is accessible at research.360scholar.org. For any privacy-related enquiries, please contact us at  Info@360scholar.org or via WhatsApp as listed on the website."
      ]
    },
    {
      id: "what-information-we-collect",
      heading: "2. What Information We Collect",
      paragraphs: [
        "We may collect the following categories of personal information:"
      ],
      bullets: [
        "Contact details: Your name, email address, and WhatsApp number when you get in touch via our contact form, WhatsApp button, or email.",
        "Service information: Your subject area, study level, academic question, and deadline when you submit an enquiry or request support.",
        "Feedback and reviews: If you submit a testimonial through our student feedback form, we collect your rating (1–5), written review, and your display preference (anonymous or first name).",
        "Chat data: If you use the live chat widget powered by Tidio, your chat messages and metadata are processed by Tidio (see Section 6 below).",
        "Usage data: Standard technical data such as your IP address, browser type, and pages visited, collected automatically when you use our website."
      ]
    },
    {
      id: "how-we-use-your-information",
      heading: "3. How We Use Your Information",
      paragraphs: [
        "We use the information we collect to:"
      ],
      bullets: [
        "Respond to your enquiry and assess whether we can support you.",
        "Deliver coaching sessions, written feedback, and academic guidance services.",
        "Process and honour refund requests under our guarantee policy.",
        "Display your testimonial on our website (only with your consent and in accordance with your display preference).",
        "Communicate with you about your sessions, pricing, and scheduling.",
        "Improve and monitor our website and services."
      ],
      afterBullets: [
        "We do not use your personal information for automated decision-making or profiling."
      ]
    },
    {
      id: "legal-basis-for-processing",
      heading: "4. Legal Basis for Processing",
      paragraphs: [
        "We process your personal data on the following legal bases:"
      ],
      bullets: [
        "Contract: To deliver the coaching services you have requested.",
        "Legitimate interests: To respond to enquiries and improve our service.",
        "Consent: Where you have expressly agreed, for example when submitting a testimonial for display."
      ]
    },
    {
      id: "how-we-store-and-protect",
      heading: "5. How We Store and Protect Your Information",
      paragraphs: [
        "We take reasonable steps to protect your personal information from unauthorised access, loss, or misuse. Enquiry data shared via WhatsApp is stored within your WhatsApp conversation with us. We do not operate a centralised database of client records beyond what is reasonably required for session delivery and invoicing.",
        "We retain your information for as long as necessary to deliver services and comply with any legal obligations, after which it is securely deleted."
      ]
    },
    {
      id: "third-party-services-tidio",
      heading: "6. Third-Party Services – Tidio Live Chat",
      paragraphs: [
        "Our website uses Tidio as a live chat provider. When you interact with the Tidio chat widget, Tidio may collect and process your personal data (including chat content and device information) in accordance with its own privacy policy. We encourage you to review Tidio's privacy policy, linked in the footer of our website.",
        "360 Scholar Research is the data controller for information you submit to us; Tidio acts as a data processor on our behalf for chat communications."
      ]
    },
    {
      id: "sharing-your-information",
      heading: "7. Sharing Your Information",
      paragraphs: [
        "We do not sell, rent or trade your personal information to third parties. We may share your information only:"
      ],
      bullets: [
        "With Tidio, as a data processor for live chat functionality.",
        "Where required by law or a regulatory authority.",
        "With our internal team (such as our Sales Manager) for the purpose of delivering your session."
      ]
    },
    {
      id: "cookies",
      heading: "8. Cookies",
      paragraphs: [
        "Our website may use cookies to ensure it functions correctly and to support the Tidio live chat widget. By continuing to use the site, you consent to our use of cookies in line with this policy. You can control cookie settings through your browser preferences."
      ]
    },
    {
      id: "your-rights",
      heading: "9. Your Rights",
      paragraphs: [
        "Depending on your location, you may have the right to:"
      ],
      bullets: [
        "Access the personal data we hold about you.",
        "Request correction of inaccurate data.",
        "Request deletion of your data (\"right to be forgotten\").",
        "Withdraw consent at any time (where processing is based on consent).",
        "Object to or restrict our processing of your data."
      ],
      afterBullets: [
        "To exercise any of these rights, please contact us at  Info@360scholar.org"
      ]
    },
    {
      id: "childrens-data",
      heading: "10. Children's Data",
      paragraphs: [
        "Our services are designed for students at foundation level and above. We do not knowingly collect personal data from children under the age of 13. If you believe we have inadvertently collected such data, please contact us immediately."
      ]
    },
    {
      id: "changes-to-this-policy",
      heading: "11. Changes to This Policy",
      paragraphs: [
        "We may update this Privacy Policy from time to time. The most current version will always be available on this page, with the effective date shown at the top. We encourage you to review it periodically."
      ]
    },
    {
      id: "contact-us",
      heading: "12. Contact Us",
      paragraphs: [
        "If you have any questions about this Privacy Policy or how we handle your data, please contact us:"
      ],
      bullets: [
        "Email:  Info@360scholar.org",
        "Website: research.360scholar.org"
      ]
    }
  ]
};

export const termsAndConditionsDoc: LegalDocument = {
  slug: "terms-and-conditions",
  breadcrumbLabel: "Terms & Conditions",
  kicker: "RESEARCH.360SCHOLAR.ORG",
  title: "Terms and Conditions",
  summary:
    "Please read these Terms and Conditions carefully before using our academic coaching services. By contacting us, booking a session or using the website at research.360scholar.org, you agree to be bound by these terms.",
  lastUpdated: "1 December 2026",
  effectiveDate: "1 December 2026",
  lastUpdatedIso: "2026-12-01",
  isDraft: false,
  seo: {
    title: "Terms and Conditions",
    description:
      "Read the 360 Scholar Research Terms and Conditions covering coaching scope, academic integrity, pricing, 50% refund policy, cancellations and governing law.",
    imageUrl: "/og-terms-and-conditions.jpg",
    imageAlt: "360 Scholar Research — Terms and Conditions"
  },
  companion: {
    label: "Read our Privacy Policy",
    href: "/privacy-policy/"
  },
  sections: [
    {
      id: "about-us",
      heading: "1. About Us",
      paragraphs: [
        "360 Scholar Research is an academic coaching and guidance service operated under the 360 Scholar group. We provide one-to-one academic support across a range of subjects and study levels. We are reachable at  Info@360scholar.org and via WhatsApp as listed on our website."
      ]
    },
    {
      id: "nature-of-our-service",
      heading: "2. Nature of Our Service – Coaching, Not Ghostwriting",
      paragraphs: [
        "360 Scholar Research provides academic coaching, guidance, and feedback. We are committed to academic integrity. This means:"
      ],
      bullets: [
        "We help you understand your brief, structure your argument, and develop your approach.",
        "We provide feedback on your draft work to improve clarity, structure, referencing, and critical analysis.",
        "We do not write, complete, or submit work on your behalf.",
        "You remain the sole author of your academic work at all times."
      ],
      afterBullets: [
        "Any support provided is intended to guide your own thinking and development. You are responsible for ensuring that your use of our service complies with your institution's academic integrity policies."
      ]
    },
    {
      id: "no-grade-guarantee",
      heading: "3. No Grade Guarantee",
      paragraphs: [
        "We do not guarantee any specific academic grade or outcome as a result of using our services. While we aim to provide high-quality guidance, your final grade is determined by your institution and is outside our control. Any improvement in your academic performance depends on a range of factors, including your own engagement with the support provided."
      ]
    },
    {
      id: "pricing-and-payment",
      heading: "4. Pricing and Payment",
      paragraphs: [
        "Free Introductory Offer: A 15-minute one-to-one advice session is available free of charge through 30 November 2026. After this date, the standard rate of £10 per hour applies to advice sessions.",
        "Wider coaching packages, written feedback, or bespoke support are priced on a case-by-case basis. No paid work begins without prior agreement on scope and cost. We will confirm pricing with you in writing (via email or WhatsApp) before any chargeable session or service commences."
      ]
    },
    {
      id: "refund-policy",
      heading: "5. Refund Policy",
      paragraphs: [
        "We offer an immediate 50% refund if a paid advice session provides no value to you. To claim this refund:"
      ],
      bullets: [
        "You must notify us immediately at the end of the session, via WhatsApp or email, stating that the session provided no value.",
        "Refunds are assessed on a case-by-case basis and are at the discretion of 360 Scholar Research.",
        "The refund applies only to paid one-to-one advice sessions and not to bespoke coaching packages or written feedback services, unless separately agreed.",
        "Refunds will be issued via the original payment method within a reasonable timeframe."
      ],
      afterBullets: [
        "This refund policy does not affect your statutory rights."
      ]
    },
    {
      id: "booking-cancellation-rescheduling",
      heading: "6. Booking, Cancellation and Rescheduling",
      paragraphs: [
        "Sessions are confirmed once we have agreed on the scope, timing, and (where applicable) the price. We ask that you give us at least 24 hours' notice if you need to cancel or reschedule a paid session. Cancellations made with less than 24 hours' notice may result in a session fee being retained. We will always try to be flexible around genuine emergencies."
      ]
    },
    {
      id: "coach-responsibilities-and-limitations",
      heading: "7. Coach Responsibilities and Limitations",
      paragraphs: [
        "Our coaches and specialists provide guidance based on their knowledge and expertise. However:"
      ],
      bullets: [
        "We are not responsible for errors or omissions arising from incomplete or inaccurate information provided by the student.",
        "Coaching is advisory in nature; decisions about your work remain yours entirely.",
        "We do not guarantee availability for extremely short-notice requests, though we will always try to assist where possible."
      ]
    },
    {
      id: "testimonials-and-feedback",
      heading: "8. Testimonials and Feedback",
      paragraphs: [
        "If you submit feedback through our student feedback form, you agree that we may display your review on our website in accordance with your chosen display preference (anonymous or first name only). We will not publish your full name, institution, or any other identifying detail without your explicit permission."
      ]
    },
    {
      id: "intellectual-property",
      heading: "9. Intellectual Property",
      paragraphs: [
        "All content on this website, including text, branding, and design, is the property of 360 Scholar Research or its licensors. You may not reproduce or redistribute any content from this website without prior written consent."
      ]
    },
    {
      id: "limitation-of-liability",
      heading: "10. Limitation of Liability",
      paragraphs: [
        "To the fullest extent permitted by law, 360 Scholar Research shall not be liable for any indirect, incidental or consequential loss arising from your use of our services, including but not limited to academic outcomes, missed deadlines, or institutional penalties. Our total liability in any circumstances shall not exceed the amount you paid for the specific session in question."
      ]
    },
    {
      id: "governing-law",
      heading: "11. Governing Law",
      paragraphs: [
        "These Terms and Conditions are governed by and construed in accordance with the laws of England and Wales. Any disputes arising from your use of our services shall be subject to the exclusive jurisdiction of the courts of England and Wales."
      ]
    },
    {
      id: "changes-to-these-terms",
      heading: "12. Changes to These Terms",
      paragraphs: [
        "We reserve the right to update these Terms and Conditions at any time. The most current version will be posted on this page with the updated effective date. Continued use of our services after any changes constitutes acceptance of the revised terms."
      ]
    },
    {
      id: "contact-us",
      heading: "13. Contact Us",
      paragraphs: [
        "If you have any questions about these Terms and Conditions, please contact us:"
      ],
      bullets: [
        "Email:  Info@360scholar.org",
        "Website: research.360scholar.org"
      ]
    }
  ]
};
