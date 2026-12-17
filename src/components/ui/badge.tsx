import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import type { VerificationStatus } from "@/types";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide",
  {
    variants: {
      variant: {
        verified: "border-emerald-400/40 bg-emerald-500/15 text-emerald-200",
        "partially-verified":
          "border-[color-mix(in_srgb,var(--accent)_45%,var(--border))] bg-[var(--accent-surface)] text-[var(--accent-bright)]",
        unverified: "border-white/20 bg-white/5 text-white/70",
        "not-publicly-available":
          "border-orange-400/40 bg-orange-500/15 text-orange-100",
        "requires-investigation":
          "border-violet-400/40 bg-violet-500/15 text-violet-100",
        default: "border-secondary/40 bg-muted text-white/80",
        accent:
          "border-[color-mix(in_srgb,var(--accent)_50%,var(--border))] bg-[var(--accent-surface)] text-[var(--accent-bright)]",
        guaranteed:
          "border-emerald-500/35 bg-emerald-500/15 text-emerald-300 normal-case tracking-normal font-semibold",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export function verificationLabel(status: VerificationStatus): string {
  const map: Record<VerificationStatus, string> = {
    verified: "Verified",
    "partially-verified": "Partially verified",
    unverified: "Unverified",
    "not-publicly-available": "Not publicly available",
    "requires-investigation": "Requires investigation",
  };
  return map[status];
}

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export function VerificationBadge({
  status,
  className,
}: {
  status: VerificationStatus;
  className?: string;
}) {
  return (
    <Badge variant={status} className={className}>
      {verificationLabel(status)}
    </Badge>
  );
}