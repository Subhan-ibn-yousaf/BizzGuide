import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  landingFaqMoreItems,
  LANDING_FAQ_TOP_COUNT,
} from "@/data/landing-faq";
import { LandingFaqAccordion } from "@/components/landing/landing-faq-accordion";
import { LandingFaqThanksNote } from "@/components/landing/landing-faq-thanks-note";
import { SectionHeading } from "@/components/home/section-heading";
import { SectionShell } from "@/components/home/section-shell";
import { FadeIn } from "@/components/home/motion";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Baqi sawalat",
  "BizSkills guide — investment, time, marketing aur support se mutaliq extra sawalat ke jawabat.",
  "/sawalat"
);

export default function SawalatPage() {
  return (
    <SectionShell className="pt-12 pb-16 md:pb-20">
      <FadeIn>
        <SectionHeading
          eyebrow="Continue reading"
          title="Baqi sawalat ke jawabat"
          description={`Pehle ${LANDING_FAQ_TOP_COUNT} sawalat home page par hain — yahan se numbering ${LANDING_FAQ_TOP_COUNT + 1} se continue hoti hai.`}
          align="center"
          className="mx-auto max-w-3xl text-center"
        />

        <LandingFaqAccordion
          items={landingFaqMoreItems}
          startNumber={LANDING_FAQ_TOP_COUNT + 1}
          className="mt-10"
        />

        <div className="mt-10 flex flex-col items-center gap-6">
          <LandingFaqThanksNote variant="all" />
          <Button asChild size="lg" variant="glow">
            <Link href="/#sawalat">
              <ArrowLeft className="h-4 w-4" aria-hidden />
              Wapas top sawalat par
            </Link>
          </Button>
        </div>
      </FadeIn>
    </SectionShell>
  );
}