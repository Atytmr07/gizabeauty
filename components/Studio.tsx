"use client";

// components/Studio.tsx — id="hakkimizda"
// The one espresso (#3B2C1E) band with travertine text, a PalmShadow overlay
// and a large faint gold sprig watermark.

import SectionLabel from "./SectionLabel";
import { Reveal, RevealItem } from "./Reveal";
import PalmShadow from "./PalmShadow";
import GoldSprig from "./GoldSprig";

const pills = [
  "Hijyen Odaklı Çalışma",
  "Kişiye Özel Analiz",
  "Randevulu Sistem",
];

export default function Studio() {
  return (
    <section
      id="hakkimizda"
      className="relative overflow-hidden bg-espresso py-20 text-travertine sm:py-28"
    >
      {/* Palm-shadow light + faint gold sprig watermark */}
      <PalmShadow corner="top-left" opacity={0.1} size={520} />
      <GoldSprig className="pointer-events-none absolute -right-4 bottom-0 z-[1] hidden h-80 w-44 text-bronze-light/10 lg:block" />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <Reveal>
          <RevealItem>
            <SectionLabel tone="travertine" className="justify-center">
              STÜDYOMUZ — 04
            </SectionLabel>
          </RevealItem>
          <RevealItem>
            <p className="mt-6 font-display text-[1.6rem] leading-relaxed text-travertine sm:text-[2rem] sm:leading-[1.5]">
              Giza Beauty Studio, Serdivan'da kendine vakit ayırmak isteyenler
              için kurulmuş bir güzellik ve bakım stüdyosu. Sokak trafiğinden
              uzak, sakin ve özel bir alandayız. Her uygulama randevuyla
              planlanır; böylece seansınız boyunca ilgimiz yalnızca size ait
              olur.
            </p>
          </RevealItem>

          <RevealItem>
            <ul className="mt-10 flex flex-wrap items-center justify-center gap-3">
              {pills.map((pill) => (
                <li
                  key={pill}
                  className="rounded-full border border-travertine/35 px-5 py-2.5 font-body text-sm text-travertine/90"
                >
                  {pill}
                </li>
              ))}
            </ul>
          </RevealItem>
        </Reveal>
      </div>
    </section>
  );
}
