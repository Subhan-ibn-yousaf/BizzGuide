"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  BookOpen,
  Briefcase,
  CircleDollarSign,
  GraduationCap,
  Link2,
  Share2,
  Smartphone,
  Sparkles,
  TrendingUp,
  UserCheck,
} from "lucide-react";
import { earnSteps } from "@/data/steps-to-earn";
import { AffiliateVisual } from "@/components/earning/affiliate-visual";
import { EarnPhaseCard } from "@/components/earning/earn-phase-card";
import { cn } from "@/lib/utils";

const stepIcons = [GraduationCap, BookOpen, Briefcase, Share2] as const;
const benefitIcons = [Smartphone, Link2, CircleDollarSign, UserCheck, Sparkles] as const;

export function StepsToEarnGrid() {
  const reduce = useReducedMotion();
  const [activeBenefit, setActiveBenefit] = useState(0);
  const featuredStep = earnSteps.find((s) => "featured" in s && s.featured);
  const benefits =
    featuredStep && "affiliateBenefits" in featuredStep ? featuredStep.affiliateBenefits : [];

  return (
    <div className="mt-14">
      <div className="flex justify-center">
        <p className="inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-border bg-muted/80 px-4 py-2 text-center text-xs text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 shrink-0 rounded-full bg-accent shadow-[0_0_10px_var(--accent-glow)]" />
            <span className="font-semibold text-white">4 phases</span>
          </span>
          <span className="text-[var(--text-muted)]">Learn → Teach → Jobs → Affiliate</span>
        </p>
      </div>

      <div className="relative mx-auto mt-12 hidden max-w-5xl lg:block">
        <div
          className="absolute left-[12.5%] right-[12.5%] top-[11px] h-px bg-gradient-to-r from-transparent via-[color-mix(in_srgb,var(--accent)_50%,transparent)] to-transparent"
          aria-hidden
        />
        <ol className="grid grid-cols-4 gap-4">
          {earnSteps.map((item) => {
            const featured = "featured" in item && item.featured;
            return (
              <li key={item.step} className="flex justify-center">
                <span
                  className={cn(
                    "relative z-10 flex h-[22px] w-[22px] items-center justify-center rounded-full border-2 bg-background",
                    featured
                      ? "border-accent shadow-[0_0_16px_var(--accent-glow)]"
                      : "border-[color-mix(in_srgb,var(--accent)_35%,var(--border))]"
                  )}
                >
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full",
                      featured ? "bg-accent" : "bg-[color-mix(in_srgb,var(--accent)_55%,transparent)]"
                    )}
                  />
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-5">
        {earnSteps.map((item, i) => {
          const Icon = stepIcons[i] ?? Share2;
          const featured = "featured" in item && item.featured;
          return (
            <EarnPhaseCard
              key={item.step}
              index={item.step}
              labelPrefix="STEP"
              title={item.title}
              body={item.body}
              icon={Icon}
              featured={featured}
              badge={featured ? "Sab se important" : undefined}
              delay={i * 0.07}
            />
          );
        })}
      </div>

      {featuredStep && benefits.length > 0 && (
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="panel-accent relative mt-10 overflow-hidden rounded-2xl p-6 md:p-8"
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[color-mix(in_srgb,var(--accent)_8%,transparent)] via-transparent to-transparent" />
          <div className="relative">
            <div className="flex min-w-0 items-start gap-3 lg:max-w-[calc(100%-14rem)] lg:pr-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[color-mix(in_srgb,var(--accent)_45%,var(--border))] bg-[color-mix(in_srgb,var(--accent)_18%,var(--elevated))] text-[var(--accent-bright)] ui-accent-glow">
                <TrendingUp className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <h4 className="text-lg font-bold text-white">
                  {"affiliateDetailTitle" in featuredStep && featuredStep.affiliateDetailTitle
                    ? featuredStep.affiliateDetailTitle
                    : "Affiliate marketing — detail"}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-white/85">
                  {featuredStep.bodyEn}
                </p>
              </div>
            </div>
            <AffiliateVisual className="mx-auto mt-5 max-w-[220px] lg:absolute lg:right-0 lg:top-0 lg:mt-0 lg:max-w-[200px]" />
          </div>

          <div className="relative mt-5 grid gap-4 sm:grid-cols-2 lg:mt-6 lg:grid-cols-3">
            {benefits.map((benefit, i) => {
              const Icon = benefitIcons[i] ?? Sparkles;
              return (
                <EarnPhaseCard
                  key={benefit.title}
                  index={i + 1}
                  labelPrefix="FAIDA"
                  title={benefit.title}
                  body={benefit.body}
                  icon={Icon}
                  delay={0.05 + i * 0.06}
                  featured={activeBenefit === i}
                  selectable
                  onSelect={() => setActiveBenefit(i)}
                />
              );
            })}
          </div>

          {"affiliateNote" in featuredStep && featuredStep.affiliateNote && (
            <p className="relative mt-6 text-xs leading-relaxed text-[var(--text-muted)]">
              {featuredStep.affiliateNote}
            </p>
          )}
        </motion.div>
      )}
    </div>
  );
}