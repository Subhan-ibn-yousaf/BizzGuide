import { coursePackages, packageInvestmentNote, profitMarketingDisclaimer } from "@/data/courses";
import { PackagePricingCard } from "@/components/courses/package-pricing-card";
import { SectionHeading } from "@/components/home/section-heading";
import { FadeIn } from "@/components/home/motion";

export function PackagePricingSection({
  showHeader = true,
  compactHeader = false,
}: {
  showHeader?: boolean;
  compactHeader?: boolean;
}) {
  return (
    <>
      {showHeader && (
        <FadeIn>
          <SectionHeading
            eyebrow="Packages"
            title={
              compactHeader
                ? "Mastery bundles & pricing"
                : "Choose the mastery bundle that fits your goals"
            }
            description={
              compactHeader
                ? "Official package creatives · confirm price at checkout"
                : "Curriculum and bundle bonuses as shown in official BizSkills package creatives. Prices below are documented from those materials—confirm on official checkout."
            }
            align="center"
            className="mx-auto max-w-3xl text-center [&_h2]:text-2xl [&_h2]:md:text-3xl [&_p]:text-sm"
          />
        </FadeIn>
      )}
      <div className="mt-6 grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-4">
        {coursePackages.map((course, i) => (
          <PackagePricingCard key={course.slug} course={course} index={i} />
        ))}
      </div>
      <FadeIn>
        <p className="mx-auto mt-5 max-w-2xl text-center text-xs font-medium text-accent">
          {packageInvestmentNote}
        </p>
        <p className="mx-auto mt-2 max-w-3xl text-center text-[10px] leading-snug text-white/40">
          {profitMarketingDisclaimer}
        </p>
      </FadeIn>
    </>
  );
}