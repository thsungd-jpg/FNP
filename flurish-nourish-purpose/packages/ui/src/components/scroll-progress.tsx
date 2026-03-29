"use client";

import * as React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { cn } from "../index";

interface ScrollProgressProps {
  className?: string;
}

/**
 * Thin scroll-progress bar fixed to the top of the viewport.
 * Renders as primary-colored strip that tracks page scroll depth.
 */
function ScrollProgress({ className }: ScrollProgressProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className={cn(
        "fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-primary",
        className
      )}
      style={{ scaleX }}
    />
  );
}

export { ScrollProgress };
