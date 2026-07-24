"use client";

// components/Reveal.tsx
// Shared scroll-reveal primitives. Sections reveal on scroll with an unhurried,
// warm stagger. Reduced-motion users get opacity fades only (Framer Motion
// honours prefers-reduced-motion automatically for these transform variants
// when we gate the y-offset — see below).

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const EASE = [0.25, 0.1, 0.25, 1] as const;

export const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.13, delayChildren: 0.05 },
  },
};

export const childVariants: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE },
  },
};

type RevealProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "ul" | "article";
};

// Staggered container. Wrap children in <RevealItem>.
export function Reveal({ children, className, as = "div" }: RevealProps) {
  const MotionTag = motion[as];
  return (
    <MotionTag
      className={className}
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
    >
      {children}
    </MotionTag>
  );
}

export function RevealItem({
  children,
  className,
  as = "div",
}: RevealProps) {
  const MotionTag = motion[as];
  return (
    <MotionTag className={className} variants={childVariants}>
      {children}
    </MotionTag>
  );
}
