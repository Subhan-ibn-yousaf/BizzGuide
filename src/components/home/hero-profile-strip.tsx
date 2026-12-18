"use client";

import Link from "next/link";
import { GraduationCap, Target } from "lucide-react";
import { guideProfile } from "@/data/guide-profile";
import { mentorIntro } from "@/data/mentor-intro";
import { Separator } from "@/components/ui/separator";

export function HeroProfileStrip() {
  return (
    <div className="panel-accent min-w-0 overflow-hidden rounded-2xl border p-4 sm:p-6">
      <div className="flex min-w-0 items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--accent-bright)] to-[var(--accent-deep)] text-base font-bold text-black shadow-[var(--shadow-accent)] sm:h-14 sm:w-14 sm:rounded-2xl sm:text-lg">
          {guideProfile.initials}
        </span>
        <div className="min-w-0 flex-1">
         
          <p className="text-lg font-bold text-white sm:text-xl">{guideProfile.name}</p>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--text-muted)] sm:text-sm">
            <span className="inline-flex items-center gap-1">
              <GraduationCap className="h-3.5 w-3.5 text-accent" aria-hidden />
              {guideProfile.role}
            </span>
          </p>
        </div>
      </div>

      <Separator className="my-5 bg-border" />

      <p className="text-center text-sm font-medium text-accent/90" dir="rtl">
        {mentorIntro.bismillah}
      </p>
      <p className="mt-1 text-center text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]">
        Hope for the best — start with Bismillah
      </p>

      <p className="mt-4 break-words text-sm font-semibold leading-relaxed text-white sm:text-base">
        {mentorIntro.greeting}
      </p>

      <div className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-[15px]">
        {mentorIntro.introParagraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-5 rounded-xl border border-border bg-elevated/40 p-4 sm:p-5">
        <h2 className="flex items-center gap-2 text-sm font-bold text-white">
          <Target className="h-4 w-4 text-[var(--accent-bright)]" aria-hidden />
          {mentorIntro.websitePurpose.title}
        </h2>
        <ul className="mt-3 grid gap-2 text-sm text-[var(--text-muted)] sm:grid-cols-2 sm:gap-x-4">
          {mentorIntro.websitePurpose.points.map((point) => (
            <li key={point} className="flex gap-2 leading-relaxed">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-bright)]" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-[var(--text-muted)]">
          Koi sawal ho to{" "}
          <Link href="#contact" className="font-medium text-[var(--accent-bright)] hover:underline">
            contact section
          </Link>{" "}
          se WhatsApp par contact karein.
        </p>
      </div>
    </div>
  );
}