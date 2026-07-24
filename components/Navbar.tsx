"use client";

// components/Navbar.tsx
// Sticky header. The hero is LIGHT, so links are espresso from the start (no
// light-on-dark inversion). On scroll >40px the bar gains a translucent
// travertine background, backdrop blur and a bronze hairline bottom border.
// MOBILE: only the wordmark + hamburger show; tapping opens a FULL-SCREEN
// overlay (not a dropdown) with body-scroll lock, Escape/backdrop close, and
// AnimatePresence mount/unmount.

import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Menu, X, MessageCircle } from "lucide-react";
import Sparkle from "./Sparkle";
import GoldSprig from "./GoldSprig";
import PalmShadow from "./PalmShadow";
import { site } from "@/data/site";
import { CAMPAIGN_ACTIVE } from "@/data/campaign";

type NavLink = { label: string; href: string };

const EASE = [0.25, 0.1, 0.25, 1] as const;

// NOTE ON THE MOBILE OVERLAY:
// framer-motion manages ONLY the root overlay's opacity (mount/exit). All inner
// entrance motion (the staggered links) is CSS-driven (see .menu-link in
// globals.css). Keeping motion.* children out of the exiting subtree guarantees
// AnimatePresence reliably calls safeToRemove and fully unmounts the overlay on
// close — otherwise an invisible opacity-0 layer can hang and block the page.

const baseLinks: NavLink[] = [
  { label: "Anasayfa", href: "#hero" },
  { label: "Uygulamalar", href: "#uygulamalar" },
  // "Kampanya" is spliced in below only when the campaign is active.
  { label: "Uzmanınız", href: "#uzman" },
  { label: "Galeri", href: "#galeri" },
  { label: "Yorumlar", href: "#yorumlar" },
  { label: "İletişim", href: "#iletisim" },
];

function buildLinks(): NavLink[] {
  const links = [...baseLinks];
  if (CAMPAIGN_ACTIVE) {
    // Insert Kampanya right after Uygulamalar.
    links.splice(2, 0, { label: "Kampanya", href: "#kampanya" });
  }
  return links;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  // `render` controls DOM presence independently of `open` so the overlay can
  // play its fade-out before unmounting. We deliberately DO NOT use framer's
  // AnimatePresence for the mount/unmount: its removal is tied to the exit
  // animation completing, which is fragile. Instead a plain timer (below)
  // unmounts the overlay a fixed time after close — deterministic and immune to
  // animation-frame throttling. `open` drives visibility + aria; `render`
  // drives presence.
  const [render, setRender] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const links = buildLinks();

  // Presence is timer-driven, NOT tied to a framer animation callback. Opening
  // mounts immediately; closing keeps the overlay mounted for the fade-out
  // duration, then unmounts. A timer (vs. onAnimationComplete / AnimatePresence
  // safeToRemove) guarantees the overlay ALWAYS unmounts on close — even if the
  // animation frame loop is throttled (background tab, reduced motion, etc.) and
  // the animation never "completes". Rapid re-open cancels the pending unmount.
  const EXIT_MS = 300;
  useEffect(() => {
    if (open) {
      setRender(true);
      return;
    }
    const t = setTimeout(() => setRender(false), EXIT_MS);
    return () => clearTimeout(t);
  }, [open]);

  // Scroll state for the translucent bar treatment.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the overlay is open; restore on close/unmount.
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  // Close on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Close the menu, THEN smooth-scroll to the anchor.
  const handleNav = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      setOpen(false);
      // Wait a frame so the overlay unmount doesn't fight the scroll.
      requestAnimationFrame(() => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    },
    [],
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-travertine/90 backdrop-blur-md border-b border-hairline"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Ana menü"
        className="mx-auto flex h-[4.75rem] max-w-6xl items-center justify-between px-5 sm:px-6"
      >
        {/* Wordmark */}
        <a
          href="#hero"
          onClick={(e) => handleNav(e, "#hero")}
          aria-label="Giza Beauty Studio — anasayfa"
          className="group flex items-center gap-2.5"
        >
          <Sparkle className="h-4 w-4 text-bronze" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-xl tracking-wordmark text-bronze">
              {site.wordmark}
            </span>
            <span className="mt-0.5 font-body text-[8.5px] uppercase tracking-[0.35em] text-muted">
              {site.wordmarkSub}
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleNav(e, link.href)}
                className="font-body text-sm text-espresso transition-colors hover:text-bronze"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp'tan randevu al"
              className="cta-sheen inline-flex items-center gap-2 rounded-[10px] bg-bronze px-4 py-2.5 font-body text-sm font-medium text-travertine shadow-warm transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Randevu Al
            </a>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Menüyü aç"
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="flex h-11 w-11 items-center justify-center rounded-[10px] text-espresso transition-colors hover:text-bronze lg:hidden"
        >
          <Menu className="h-7 w-7" aria-hidden="true" />
        </button>
      </nav>

      {/* Full-screen mobile overlay. Presence is controlled by `render`;
          opacity follows `open`; unmount happens in onAnimationComplete once the
          fade-out finishes. (See the note in the component body on why we avoid
          AnimatePresence here.) */}
      {render && (
        <motion.div
          id="mobile-menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: open ? 1 : 0 }}
          transition={{ duration: 0.28, ease: EASE }}
          className="fixed inset-0 z-[60] bg-travertine lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Ana menü"
          onClick={(e) => {
            // Backdrop click closes (only when the click is on the overlay
            // itself, not on the inner content).
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
            {/* Atmosphere behind the links */}
            <PalmShadow corner="top-left" opacity={0.1} size={480} />
            <GoldSprig
              className="pointer-events-none absolute -right-6 bottom-8 h-64 w-36 text-bronze-light/25"
              flip
            />

            <div className="relative flex h-full flex-col px-6 pb-10 pt-5">
              {/* Top row: wordmark + close */}
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Sparkle className="h-4 w-4 text-bronze" />
                  <span className="font-display text-lg tracking-wordmark text-bronze">
                    {site.wordmark}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Menüyü kapat"
                  className="flex h-11 w-11 items-center justify-center rounded-[10px] text-espresso transition-colors hover:text-bronze"
                >
                  <X className="h-7 w-7" aria-hidden="true" />
                </button>
              </div>

              {/* Centred stacked links */}
              <nav
                aria-label="Mobil menü bağlantıları"
                className="flex flex-1 flex-col items-center justify-center gap-6"
              >
                {links.map((link, i) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNav(e, link.href)}
                    className="menu-link font-display text-3xl text-espresso transition-colors hover:text-bronze"
                    style={{ animationDelay: `${0.08 + i * 0.07}s` }}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              {/* Footer of the overlay: phone, note, WhatsApp CTA */}
              <div className="flex flex-col items-center gap-3 text-center">
                <a
                  href={`tel:${site.phoneE164}`}
                  className="font-display text-2xl tracking-wide text-bronze"
                  aria-label={`Telefon: ${site.phoneDisplay}`}
                >
                  {site.phoneDisplay}
                </a>
                <p className="font-body text-xs text-muted">
                  {site.hours.note}
                </p>
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp'tan randevu al"
                  className="cta-sheen mt-1 inline-flex w-full max-w-xs items-center justify-center gap-2 rounded-[12px] bg-bronze px-6 py-4 font-body text-base font-medium text-travertine shadow-warm"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  WhatsApp'tan Randevu
                </a>
              </div>
            </div>
        </motion.div>
      )}
    </header>
  );
}
