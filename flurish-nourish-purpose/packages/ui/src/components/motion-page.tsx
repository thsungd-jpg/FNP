"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../index";

interface MotionPageProps {
  children: React.ReactNode;
  className?: string;
}

const pageVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] },
  },
};

/**
 * Subtle fade-up wrapper for page content.
 * Provides a restrained entrance animation.
 */
function MotionPage({ children, className }: MotionPageProps) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={pageVariants}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

interface MotionSectionProps {
  children: React.ReactNode;
  className?: string;
  /** Delay multiplier for stagger — defaults to 0 */
  delay?: number;
}

const sectionVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.1, 0.25, 1],
      delay: delay * 0.1,
    },
  }),
};

/**
 * Subtle fade-up wrapper for individual sections.
 * Use `delay` for staggered reveals.
 */
function MotionSection({ children, className, delay = 0 }: MotionSectionProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-48px" }}
      custom={delay}
      variants={sectionVariants}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

export { MotionPage, MotionSection };
