"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Minus, Plus } from "lucide-react";
import { landingFaqItems } from "@/data/landing-faq";
import { SectionHeading } from "@/components/home/section-heading";
import { FadeIn } from "@/components/home/motion";
import { cn } from "@/lib/utils";

export function LandingFaqSection() {
  return (
    <FadeIn>
      <SectionHeading
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        description="BizSkills, packages aur earning ke baare mein short answers — taake decide karna easy ho."
        align="center"
        className="mx-auto max-w-2xl text-center"
      />

      <AccordionPrimitive.Root
        type="single"
        collapsible
        defaultValue={landingFaqItems[0]?.id}
        className="panel-surface mx-auto mt-10 max-w-3xl rounded-2xl border px-4 sm:px-6 md:px-8"
      >
        {landingFaqItems.map((item) => (
          <AccordionPrimitive.Item
            key={item.id}
            value={item.id}
            className="border-b border-border last:border-b-0"
          >
            <AccordionPrimitive.Header className="flex">
              <AccordionPrimitive.Trigger
                className={cn(
                  "group flex flex-1 items-center justify-between gap-4 py-5 text-left text-base font-semibold text-white transition-colors",
                  "hover:text-[var(--accent-bright)] data-[state=open]:text-[var(--accent-bright)]"
                )}
              >
                <span className="pr-2">{item.question}</span>
                <span
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-elevated",
                    "group-data-[state=open]:border-[color-mix(in_srgb,var(--accent)_40%,var(--border))] group-data-[state=open]:bg-[var(--accent-surface)]"
                  )}
                >
                  <Plus className="h-4 w-4 text-[var(--accent-bright)] group-data-[state=open]:hidden" />
                  <Minus className="hidden h-4 w-4 text-[var(--accent-bright)] group-data-[state=open]:block" />
                </span>
              </AccordionPrimitive.Trigger>
            </AccordionPrimitive.Header>
            <AccordionPrimitive.Content className="overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
              <p className="pb-5 leading-relaxed text-[var(--text-muted)]">{item.answer}</p>
            </AccordionPrimitive.Content>
          </AccordionPrimitive.Item>
        ))}
      </AccordionPrimitive.Root>
    </FadeIn>
  );
}