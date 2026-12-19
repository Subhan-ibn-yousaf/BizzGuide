"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  landingFaqMoreItems,
  landingFaqTopItems,
  LANDING_FAQ_TOP_COUNT,
} from "@/data/landing-faq";
import { LandingFaqAccordion } from "@/components/landing/landing-faq-accordion";
import { LandingFaqThanksNote } from "@/components/landing/landing-faq-thanks-note";
import { SectionHeading } from "@/components/home/section-heading";
import { FadeIn } from "@/components/home/motion";
import { Button } from "@/components/ui/button";

export function LandingFaqSection() {
  const moreCount = landingFaqMoreItems.length;

  return (
    <FadeIn>
      <SectionHeading
        eyebrow="Shuru karne se pehle"
        title="Zehan mein aane wale sawalat"
        description={`Sab se zyada pooche jane wale ${LANDING_FAQ_TOP_COUNT} sawalat neeche hain — baqi alag page par continue kar sakte hain.`}
        align="center"
        className="mx-auto max-w-3xl text-center"
      />

      <LandingFaqAccordion items={landingFaqTopItems} startNumber={1} className="mt-10" />

      {moreCount > 0 ? (
        <div className="mt-10 flex flex-col items-center gap-6 text-center">
          <LandingFaqThanksNote variant="top-ten" />
          <p className="max-w-xl text-sm text-[var(--text-muted)]">
            Aur {moreCount} sawalat baki hain — investment, time, marketing aur support waghera.
          </p>
          <Button asChild size="lg" variant="glow">
            <Link href="/sawalat">
              Baqi sawalat parhein
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Button>
        </div>
      ) : null}
    </FadeIn>
  );
}