"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Minus, Plus } from "lucide-react";
import type { LandingFaqItem } from "@/data/landing-faq";
import { cn } from "@/lib/utils";

export function LandingFaqAccordion({
  items,
  startNumber = 1,
  defaultOpenId,
  className,
}: {
  items: readonly LandingFaqItem[];
  startNumber?: number;
  defaultOpenId?: string;
  className?: string;
}) {
  const firstId = defaultOpenId ?? items[0]?.id;

  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      defaultValue={firstId}
      className={cn(
        "panel-surface w-full rounded-2xl border px-4 sm:px-6 md:px-8",
        className
      )}
    >
      {items.map((item, index) => {
        const number = startNumber + index;
        return (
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
                <span className="flex min-w-0 items-baseline gap-3 pr-2">
                  <span
                    className="shrink-0 tabular-nums text-sm font-bold text-[var(--accent-bright)]"
                    aria-hidden
                  >
                    {number}.
                  </span>
                  <span>{item.question}</span>
                </span>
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
              <p className="pb-5 pl-8 leading-relaxed text-[var(--text-muted)] sm:pl-9">
                {item.answer}
              </p>
            </AccordionPrimitive.Content>
          </AccordionPrimitive.Item>
        );
      })}
    </AccordionPrimitive.Root>
  );
}