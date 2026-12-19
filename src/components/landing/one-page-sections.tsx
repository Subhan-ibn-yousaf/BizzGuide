import { PackagePricingSection } from "@/components/courses/package-pricing-section";
import { StepsToEarnGrid } from "@/components/earning/steps-to-earn-grid";
import { InvestmentMotivationSection } from "@/components/landing/investment-motivation-section";
import { LandingFaqSection } from "@/components/landing/landing-faq-section";
import { MentorContactSection } from "@/components/landing/mentor-contact-section";
import { SectionHeading } from "@/components/home/section-heading";
import { SectionShell } from "@/components/home/section-shell";

export function OnePageSections() {
  return (
    <>
      <SectionShell
        id="packages"
        className="min-h-[calc(100svh-var(--site-header-height))] bg-background py-12 md:py-14"
      >
        <PackagePricingSection compactHeader />
      </SectionShell>

      <SectionShell id="steps" variant="band" className="min-h-[calc(100svh-var(--site-header-height))]">
        <SectionHeading
          eyebrow="Earning path"
          title="Steps to earn"
          description="Seekhna → sikhana → jobs → affiliate. Step 4 par zyada focus."
          align="center"
          className="mx-auto max-w-3xl text-center"
        />
        <StepsToEarnGrid />
      </SectionShell>

      <SectionShell variant="band" className="py-16 md:py-20">
        <InvestmentMotivationSection />
      </SectionShell>

      <SectionShell id="sawalat" className="py-16 md:py-20">
        <LandingFaqSection />
      </SectionShell>

      <SectionShell
        id="contact"
        className="min-h-[calc(100svh-var(--site-header-height))] bg-background py-12 md:py-14"
      >
        <MentorContactSection />
      </SectionShell>
    </>
  );
}