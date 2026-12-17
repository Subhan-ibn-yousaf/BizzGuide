import { pageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/layout/page-header";

export const metadata = pageMetadata(
  "Privacy Policy",
  "BizGuide privacy practices for this independent research site.",
  "/privacy"
);

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <PageHeader
        title="BizGuide privacy policy"
        description="Applies to this independent website—not BizSkills."
      />
      <div className="mt-10 space-y-4 text-sm leading-relaxed text-text/80">
        <p>
          BizGuide is a static research site. The contact form runs in demo mode and does not transmit data to a
          server unless you configure a backend.
        </p>
        <p>
          We may use local browser storage for theme preferences via next-themes. No analytics are embedded by
          default in this open-source template.
        </p>
        <p>
          For official BizSkills data handling, review{" "}
          <a href="https://bizskills.in/privacy-policy/" className="text-secondary underline">
            their privacy policy
          </a>
          .
        </p>
      </div>
    </article>
  );
}