import type { Metadata } from "next";
import { JsonLd } from "../../components/json-ld";
import { LegalPageView } from "../../components/legal-page-view";
import { termsAndConditionsDoc } from "../../legal-content";
import { buildPageMetadata } from "../seo";
import { buildLegalPageStructuredData } from "../structured-data";

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: termsAndConditionsDoc.seo.title,
    description: termsAndConditionsDoc.seo.description,
    path: `/${termsAndConditionsDoc.slug}/`,
    imageUrl: termsAndConditionsDoc.seo.imageUrl,
    imageAlt: termsAndConditionsDoc.seo.imageAlt
  }),
  ...(termsAndConditionsDoc.isDraft ? { robots: { index: false, follow: true } } : {})
};

export default function TermsAndConditionsPage() {
  const structuredData = buildLegalPageStructuredData(termsAndConditionsDoc);

  return (
    <>
      <JsonLd data={structuredData} />
      <LegalPageView doc={termsAndConditionsDoc} />
    </>
  );
}
