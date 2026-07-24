"use client";

// components/Hero.tsx
// Full-viewport light travertine canvas. Entrance choreography (section 5):
// palm shadow fades in first → gold sprig draws itself via pathLength → the
// Forum headline reveals word by word → the four-point sparkle twinkles once.

import { motion } from "framer-motion";
import { MessageCircle, ArrowDown } from "lucide-react";
import PalmShadow from "./PalmShadow";
import PhotoPlaceholder from "./PhotoPlaceholder";
import { site } from "@/data/site";

const EASE = [0.25, 0.1, 0.25, 1] as const;

const headline = "Kendinin en iyi haline hoş geldin.";
const words = headline.split(" ");

export default function Hero() {
  const scrollToApplications = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document
      .querySelector("#uygulamalar")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      id="hero"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-travertine pb-16 pt-28 sm:pt-32"
    >
      {/* Palm-shadow light across the top-left corner — fades in first. */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <PalmShadow corner="top-left" opacity={0.13} size={640} />
        <PalmShadow corner="bottom-right" opacity={0.08} size={420} />
      </motion.div>

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        {/* Type column (below the image on mobile via order) */}
        <div className="order-2 lg:order-1">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
            className="flex items-center gap-3"
          >
            <SparkleTwinkle delay={2.4} />
            <span className="font-body text-[11px] uppercase tracking-label text-bronze sm:text-xs">
              Serdivan · Sakarya — Premium Beauty &amp; Skin Care
            </span>
          </motion.div>

          {/* Headline — word by word */}
          <h1 className="mt-5 font-display text-espresso [font-size:clamp(2.5rem,8vw,5.25rem)] [line-height:1.05]">
            {words.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: 1.5 + i * 0.16,
                  ease: EASE,
                }}
                className="mr-[0.28em] inline-block"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          {/* Sub-line */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.5, ease: EASE }}
            className="mt-6 max-w-xl font-body text-base leading-8 text-muted sm:text-lg"
          >
            Profesyonel cilt bakımı, lazer epilasyon, kaş tasarımı ve bölgesel
            incelme — kişiye özel analizle planlanır.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.7, ease: EASE }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp'tan randevu al"
              className="cta-sheen inline-flex items-center justify-center gap-2 rounded-[12px] bg-bronze px-7 py-4 font-body text-base font-medium text-travertine shadow-warm transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              WhatsApp'tan Randevu
            </a>
            <a
              href="#uygulamalar"
              onClick={scrollToApplications}
              aria-label="Uygulamaları gör"
              className="inline-flex items-center justify-center gap-2 rounded-[12px] border border-bronze bg-transparent px-7 py-4 font-body text-base font-medium text-bronze transition-colors hover:bg-bronze/5 active:scale-[0.98]"
            >
              Uygulamaları Gör
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </motion.div>

          {/* Trust strip — NO star rating (young studio). */}
          <motion.ul
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.9, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 font-body text-xs text-muted sm:text-sm"
          >
            {[
              "Uzm. Est. Ukte Hilal Ulus",
              "Hijyen Önceliği",
              "Randevu ile Çalışılır",
            ].map((item, i) => (
              <li key={item} className="flex items-center gap-5">
                {i > 0 && (
                  <span className="h-1 w-1 rounded-full bg-bronze-light" />
                )}
                <span>{item}</span>
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Image column, framed by the gold sprig (drawn via pathLength) */}
        <div className="relative order-1 lg:order-2">
          <HeroSprigFrame />
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: EASE }}
            className="relative overflow-hidden rounded-[14px] border border-hairline shadow-warm"
          >
            <div className="aspect-[4/5] w-full">
              <PhotoPlaceholder
                label="Stüdyo İç Mekân / Uygulama Detayı"
                hint="Sıcak, aydınlık bir stüdyo ya da bakım detayı fotoğrafı ekleyin."
              />
            </div>
          </motion.div>
        </div>
      </div>
    </header>
  );
}

// The four-point sparkle that twinkles once after the headline.
function SparkleTwinkle({ delay }: { delay: number }) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-3.5 w-3.5 text-bronze-mid"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: [0, 1.15, 1], opacity: [0, 1, 0.9] }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      <path d="M12 0 C12.7 5.9 18.1 11.3 24 12 C18.1 12.7 12.7 18.1 12 24 C11.3 18.1 5.9 12.7 0 12 C5.9 11.3 11.3 5.9 12 0 Z" />
    </motion.svg>
  );
}

// Gold sprig that frames the hero image, drawing itself in via pathLength.
function HeroSprigFrame() {
  return (
    <svg
      viewBox="0 0 140 260"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute -left-7 -top-8 z-10 h-40 w-24 text-bronze-mid sm:h-52 sm:w-28"
    >
      <motion.g
        stroke="currentColor"
        strokeWidth={1.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.9, ease: "easeInOut" }}
      >
        <path d="M20 250 C22 200 30 150 26 100 C22 60 30 26 44 8" />
        <path d="M40 40 C56 34 68 40 76 56 C60 60 48 54 40 46" />
        <path d="M32 84 C48 80 60 88 66 102 C50 102 40 94 34 86" />
        <path d="M28 128 C44 126 56 136 60 150 C44 148 36 140 30 130" />
        <circle cx="46" cy="20" r="2.6" />
        <circle cx="40" cy="60" r="2.3" />
      </motion.g>
    </svg>
  );
}
