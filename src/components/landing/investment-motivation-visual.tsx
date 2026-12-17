import Image from "next/image";
import { cn } from "@/lib/utils";

export function InvestmentMotivationVisual({ className }: { className?: string }) {
  return (
    <figure
      className={cn(
        "relative isolate z-10 mx-auto w-full overflow-hidden rounded-2xl border border-[color-mix(in_srgb,var(--accent)_25%,var(--border))] bg-surface shadow-[var(--shadow-card)]",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
      <Image
        src="/images/investment-motivation.jpg"
        alt="Khud par invest — skills se growth, fazool kharch se behtar"
        width={560}
        height={560}
        className="h-auto w-full object-cover"
        priority={false}
      />
      <figcaption className="absolute bottom-0 left-0 right-0 px-3 py-2.5 text-center text-[11px] font-semibold text-[var(--accent-bright)]">
        Khud par invest — skills se growth
      </figcaption>
    </figure>
  );
}