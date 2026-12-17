import { pageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/layout/page-header";

export const metadata = pageMetadata(
  "Terms of Use",
  "Terms for using BizGuide independent research content.",
  "/terms"
);

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <PageHeader title="BizGuide terms of use" description="Educational use only." />
      <div className="mt-10 space-y-4 text-sm leading-relaxed text-text/80">
        <p>
          Content is provided for education and research. BizGuide is not affiliated with BizSkills. We make no
          warranties about accuracy beyond cited sources; you must verify before financial decisions.
        </p>
        <p>
          Do not rely on hypothetical calculators or summaries as financial advice. Trademarks belong to their
          owners.
        </p>
        <p>
          For BizSkills contractual terms, see{" "}
          <a href="https://bizskills.in/terms-and-conditions/" className="text-secondary underline">
            official terms
          </a>
          .
        </p>
      </div>
    </div>
  );
}