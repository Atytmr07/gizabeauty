"use client";

// components/WhatsAppFab.tsx
// Floating mobile-only WhatsApp button (bottom-right, bronze circle). Appears
// after the user scrolls past the hero so it never covers the hero CTAs.

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { site } from "@/data/site";

export default function WhatsAppFab() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={site.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp'tan randevu al"
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 10 }}
          transition={{ type: "spring", stiffness: 380, damping: 24 }}
          className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-bronze text-travertine shadow-warm-lift lg:hidden"
        >
          <MessageCircle className="h-7 w-7" aria-hidden="true" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
