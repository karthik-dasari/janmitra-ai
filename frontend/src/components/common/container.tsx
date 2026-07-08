import type { ElementType, HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

interface ContainerProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
}

/** Standard page container: max-w-7xl, responsive gutters — matches the Stitch grid. */
function Container({ as: Comp = "div", className, ...props }: ContainerProps) {
  return <Comp className={cn("mx-auto w-full max-w-7xl px-6", className)} {...props} />;
}

export { Container };
