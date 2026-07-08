import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

/** Frosted-glass surface used for elevated preview panels and overlays. */
function GlassCard({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("rounded-2xl glass-panel", className)} {...props} />;
}

export { GlassCard };
