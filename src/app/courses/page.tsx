import { pageMetadata } from "@/lib/metadata";
import { PackagePricingSection } from "@/components/courses/package-pricing-section";
import { SectionShell } from "@/components/home/section-shell";

export const metadata = pageMetadata(
  "Courses & Packages",
  "Compare BizSkills mastery packages with prices, curriculum, and stated referral figures.",
  "/courses"
);

export default function CoursesPage() {
  return (
    <SectionShell className="py-10 pt-12">
      <PackagePricingSection compactHeader />
    </SectionShell>
  );
}