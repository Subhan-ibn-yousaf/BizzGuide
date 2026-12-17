import { pageMetadata } from "@/lib/metadata";
import { faqItems } from "@/data/faq";
import { FaqSection } from "@/components/faq/faq-section";
import { PageHeader } from "@/components/layout/page-header";

export const metadata = pageMetadata(
  "FAQ",
  "Searchable BizSkills questions with honest verification labels.",
  "/faq"
);

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <PageHeader title="FAQ knowledge base" description="Search or filter by category." />
      <div className="mt-10">
        <FaqSection items={faqItems} />
      </div>
    </div>
  );
}