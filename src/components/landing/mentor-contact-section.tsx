"use client";

import { MessageCircle } from "lucide-react";
import { guideProfile } from "@/data/guide-profile";
import { SectionHeading } from "@/components/home/section-heading";
import { MentorContactVisual } from "@/components/landing/mentor-contact-visual";
import { FadeIn } from "@/components/home/motion";
import { Button } from "@/components/ui/button";

const defaultWhatsAppMessage =
  "Assalam-o-Alaikum Muhammad Subhan bhai, maine guide study ki hai — mera sawal / agla step discuss karna hai.";

export function MentorContactSection() {
  const whatsappHref = `https://wa.me/${guideProfile.whatsappE164}?text=${encodeURIComponent(defaultWhatsAppMessage)}`;

  return (
    <FadeIn>
      <SectionHeading
        eyebrow="Contact"
        title="WhatsApp par rabta"
        description="Sawal ya guidance ke liye neeche diye gaye number par message karein."
        align="center"
        className="mx-auto max-w-2xl text-center"
      />

      <div className="mt-10 grid items-center gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
        <MentorContactVisual className="lg:justify-self-start" />

        <div className="panel-surface w-full max-w-md justify-self-center rounded-2xl border p-8 text-center lg:justify-self-end lg:p-10">
          <p className="text-sm text-[var(--text-muted)]">WhatsApp</p>
          <p className="mt-2 text-2xl font-bold tracking-wide text-white sm:text-3xl">
            {guideProfile.whatsappDisplay}
          </p>
          <Button asChild variant="glow" size="lg" className="mt-6 w-full">
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-5 w-5" />
              WhatsApp kholo
            </a>
          </Button>
        </div>
      </div>
    </FadeIn>
  );
}