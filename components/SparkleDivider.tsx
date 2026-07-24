"use client";

// components/SparkleDivider.tsx
// Divider between sections: a thin bronze hairline with the four-point sparkle
// centred. Gentle scale 0.9 → 1 with a soft opacity pulse on scroll into view,
// once only. Reduced-motion users get the static, fully-visible glyph.

import { motion } from "framer-motion";
import Sparkle from "./Sparkle";

export default function SparkleDivider() {
  return (
    <div
      className="relative mx-auto flex w-full max-w-6xl items-center gap-4 px-6 py-2"
      aria-hidden="true"
    >
      <span className="h-px flex-1 bg-hairline" />
      <motion.span
        initial={{ scale: 0.9, opacity: 0.4 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
        className="text-bronze-mid"
      >
        <Sparkle className="h-3.5 w-3.5" />
      </motion.span>
      <span className="h-px flex-1 bg-hairline" />
    </div>
  );
}
