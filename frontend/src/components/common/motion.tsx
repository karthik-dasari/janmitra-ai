"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

interface FadeInProps extends HTMLMotionProps<"div"> {
  /** Stagger offset in seconds. */
  delay?: number;
  /** Vertical travel distance in px. */
  distance?: number;
}

/** Entrance animation wrapper — fades and rises once when scrolled into view. */
export function FadeIn({ delay = 0, distance = 24, ...props }: FadeInProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <motion.div {...props} />;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.6, delay, ease: [0.2, 0, 0, 1] }}
      {...props}
    />
  );
}
