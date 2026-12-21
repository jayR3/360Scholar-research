import type { Metadata } from "next";
import { JsonLd } from "../../components/json-ld";
import { LegalPageView } from "../../components/legal-page-view";
import { privacyPolicyDoc } from "../../legal-content";
import { buildPageMetadata } from "../seo";
import { buildLegalPageStructuredData } from "../structured-data";

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: privacyPolicyDoc.seo.title,
    description: privacyPolicyDoc.seo.description,
    path: `/${privacyPolicyDoc.slug}/`,
    imageUrl: privacyPolicyDoc.seo.imageUrl,
    imageAlt: privacyPolicyDoc.seo.imageAlt
  }),
  ...(privacyPolicyDoc.isDraft ? { robots: { index: false, follow: true } } : {})
};

export default function PrivacyPolicyPage() {
  const structuredData = buildLegalPageStructuredData(privacyPolicyDoc);

  return (
    <>
      <JsonLd data={structuredData} />
      <LegalPageView doc={privacyPolicyDoc} />
    </>
  );
}
