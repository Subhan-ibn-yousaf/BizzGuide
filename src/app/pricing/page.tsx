import { pageMetadata } from "@/lib/metadata";
import { PackagePricingSection } from "@/components/courses/package-pricing-section";
import { SectionShell } from "@/components/home/section-shell";
import { Card, CardContent } from "@/components/ui/card";
import { VerificationBadge } from "@/components/ui/badge";

export const metadata = pageMetadata(
  "Pricing",
  "BizSkills package prices and stated referral profits—with verification notes.",
  "/pricing"
);

export default function PricingPage() {
  return (
    <>
      <SectionShell className="py-10 pt-12">
        <PackagePricingSection compactHeader />
      </SectionShell>
      <SectionShell variant="inset" className="pb-20">
        <Card className="mx-auto max-w-3xl">
          <CardContent className="space-y-3 p-6 text-sm text-[var(--text-muted)]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-white">Price verification</span>
              <VerificationBadge status="partially-verified" />
            </div>
            <p>
              Amounts match BizSkills package marketing shared in official-style bundle graphics.
              Dedicated{" "}
              <a
                href="https://bizskills.in/pricing/"
                className="text-accent underline"
                target="_blank"
                rel="noreferrer"
              >
                bizskills.in/pricing/
              </a>{" "}
              returned 404 during our December 16, 2026 check. Always confirm the live checkout price.
            </p>
          </CardContent>
        </Card>
      </SectionShell>
    </>
  );
}