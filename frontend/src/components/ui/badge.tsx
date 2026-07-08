import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const badgeVariants = cva(
  "inline-flex items-center gap-2 rounded-full px-3 py-1 text-label-sm font-medium",
  {
    variants: {
      variant: {
        primary: "bg-primary-container/10 text-primary border border-primary/20",
        secondary: "bg-secondary-container text-on-secondary-container",
        outline: "border border-outline-variant text-on-surface-variant",
        success: "bg-priority-low/10 text-priority-completed border border-priority-low/30",
        warning: "bg-priority-medium/10 text-priority-high border border-priority-medium/30",
        error: "bg-error-container text-on-error-container",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  },
);

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {
  /** Show an animated pulsing status dot. */
  withDot?: boolean;
}

function Badge({ className, variant, withDot = false, children, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props}>
      {withDot && <span aria-hidden className="size-2 animate-pulse-dot rounded-full bg-primary" />}
      {children}
    </span>
  );
}

export { Badge, badgeVariants };
