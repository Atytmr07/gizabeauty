"use client";

// components/Footer.tsx
// Espresso band with a bronze hairline top border, a PalmShadow overlay and the
// gold sprig. Repeats the compliance disclaimer verbatim (see Applications).

import { MapPin, Phone, Clock, Instagram } from "lucide-react";
import Sparkle from "./Sparkle";
import PalmShadow from "./PalmShadow";
import GoldSprig from "./GoldSprig";
import { site } from "@/data/site";
import { CAMPAIGN_ACTIVE } from "@/data/campaign";

const navLinks = [
  { label: "Anasayfa", href: "#hero" },
  { label: "Uygulamalar", href: "#uygulamalar" },
  ...(CAMPAIGN_ACTIVE ? [{ label: "Kampanya", href: "#kampanya" }] : []),
  { label: "Uzmanınız", href: "#uzman" },
  { label: "Galeri", href: "#galeri" },
  { label: "Yorumlar", href: "#yorumlar" },
  { label: "İletişim", href: "#iletisim" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-bronze bg-espresso text-travertine">
      <PalmShadow corner="top-right" opacity={0.09} size={460} />
      <GoldSprig className="pointer-events-none absolute -left-4 bottom-0 z-[1] hidden h-72 w-40 text-bronze-light/10 lg:block" />

      <div className="relative mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Wordmark + brand line */}
          <div>
            <div className="flex items-center gap-2.5">
              <Sparkle className="h-5 w-5 text-bronze-light" />
              <div className="flex flex-col leading-none">
                <span className="font-display text-3xl tracking-wordmark text-travertine">
                  {site.wordmark}
                </span>
                <span className="mt-1 font-body text-[9px] uppercase tracking-[0.35em] text-travertine/60">
                  {site.wordmarkSub}
                </span>
              </div>
            </div>
            <p className="mt-5 max-w-xs font-display text-lg leading-relaxed text-travertine/85">
              {site.brandLine}
            </p>
          </div>

          {/* Quick nav */}
          <nav aria-label="Alt menü">
            <h3 className="font-body text-xs uppercase tracking-label text-bronze-light">
              Menü
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-body text-sm text-travertine/80 transition-colors hover:text-travertine"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="font-body text-xs uppercase tracking-label text-bronze-light">
              İletişim
            </h3>
            <ul className="mt-4 space-y-3 font-body text-sm text-travertine/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-bronze-light" aria-hidden="true" />
                <span>{site.address.full}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-bronze-light" aria-hidden="true" />
                <a href={`tel:${site.phoneE164}`} className="hover:text-travertine">
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-bronze-light" aria-hidden="true" />
                <span>{site.hours.display}</span>
              </li>
            </ul>
          </div>

          {/* Instagram */}
          <div>
            <h3 className="font-body text-xs uppercase tracking-label text-bronze-light">
              Sosyal
            </h3>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram'da @gizabeauty.tr"
              className="mt-4 inline-flex items-center gap-2 font-body text-sm text-travertine/80 transition-colors hover:text-travertine"
            >
              <Instagram className="h-5 w-5 text-bronze-light" aria-hidden="true" />
              {site.handle}
            </a>
          </div>
        </div>

        {/*
          COMPLIANCE DISCLAIMER — verbatim, second required placement.
          ⚠️ OWNER TODO: confirm wording against current Sağlık Bakanlığı /
          Reklam Kurulu requirements before launch.
        */}
        <p className="mt-12 max-w-3xl font-body text-xs leading-6 text-travertine/55">
          Uygulamalarımız kişiye özel analiz sonrası planlanır; sonuçlar kişiden
          kişiye değişiklik gösterebilir. Sağlık durumunuza dair endişeleriniz
          varsa uygulama öncesinde hekiminize danışmanız önerilir.
        </p>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col gap-2 border-t border-travertine/15 pt-6 font-body text-xs text-travertine/60 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Giza Beauty Studio · Serdivan, Sakarya</span>
          <span>Randevu: {site.phoneDisplay}</span>
        </div>
      </div>
    </footer>
  );
}
