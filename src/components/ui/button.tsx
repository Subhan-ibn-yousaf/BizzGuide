import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4",
  {
    variants: {
      variant: {
        default:
          "border border-border bg-muted text-white hover:border-[color-mix(in_srgb,var(--accent)_25%,var(--border))] hover:bg-[#262626]",
        glow:
          "bg-gradient-to-r from-[var(--accent-bright)] to-[var(--accent-deep)] text-black shadow-[var(--shadow-accent)] hover:brightness-110 active:scale-[0.98]",
        secondary:
          "border border-border bg-transparent text-white hover:bg-muted",
        accent:
          "bg-[var(--accent)] text-black hover:bg-[var(--accent-bright)] active:scale-[0.98]",
        ghost: "text-[var(--text-muted)] hover:bg-muted hover:text-white",
        link: "text-[var(--link)] underline-offset-4 hover:text-[var(--accent-bright)] hover:underline",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-8 text-base",
        icon: "h-10 w-10 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };