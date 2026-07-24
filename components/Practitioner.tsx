"use client";

// components/Practitioner.tsx — id="uzman"
// GIVEN MAJOR WEIGHT: for a young studio with few reviews, the practitioner IS
// the proof. 50/50 split (stacked on mobile): a portrait framed inside the gold
// sprig arch beside the bio.
//
// ⚠️ OWNER TODO: replace this bio with your own words, and list your actual
// certifications and training (e.g. hangi eğitimler, hangi sertifikalar). For a
// young studio, named credentials are the fastest trust to build. Also swap the
// placeholder portrait for a real photograph.

import { Instagram } from "lucide-react";
import SectionLabel from "./SectionLabel";
import { Reveal, RevealItem } from "./Reveal";
import GoldSprig from "./GoldSprig";
import PhotoPlaceholder from "./PhotoPlaceholder";
import { site } from "@/data/site";

export default function Practitioner() {
  return (
    <section
      id="uzman"
      className="relative overflow-hidden bg-stone py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        {/* Portrait framed by the gold sprig arch */}
        <Reveal className="relative order-1">
          <RevealItem className="relative mx-auto max-w-sm lg:max-w-none">
            <GoldSprig className="pointer-events-none absolute -left-6 -top-8 z-10 h-44 w-24 text-bronze-mid" />
            <GoldSprig
              className="pointer-events-none absolute -bottom-8 -right-6 z-10 h-44 w-24 text-bronze-mid"
              flip
            />
            <div className="relative overflow-hidden rounded-[14px] border border-hairline shadow-warm">
              <div className="aspect-[4/5] w-full">
                <PhotoPlaceholder
                  label="Uzm. Est. Ukte Hilal Ulus — Portre"
                  hint="Kurucunun sıcak, profesyonel bir portre fotoğrafını ekleyin."
                />
              </div>
            </div>
          </RevealItem>
        </Reveal>

        {/* Bio */}
        <Reveal className="order-2">
          <RevealItem>
            <SectionLabel>UZMANINIZ — 02</SectionLabel>
          </RevealItem>
          <RevealItem as="div">
            <h2 className="mt-4 font-display text-espresso [font-size:clamp(1.9rem,4.5vw,3rem)] [line-height:1.12]">
              Uzm. Est. Ukte Hilal Ulus
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="mt-2 font-body text-sm uppercase tracking-[0.14em] text-bronze">
              {site.founder.role}
            </p>
          </RevealItem>
          <RevealItem>
            <p className="mt-6 font-body text-base leading-8 text-espresso/90">
              Giza Beauty Studio'yu, her danışanın kendini rahat ve gerçekten
              ilgilenilmiş hissettiği bir alan olsun diye kurdum. Uygulamaya
              başlamadan önce cildinizi ve ihtiyacınızı birlikte konuşuyor, planı
              buna göre belirliyoruz. Hijyen ve ürün kalitesi benim için tartışma
              konusu değil.
            </p>
          </RevealItem>
          <RevealItem>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram'da @gizabeauty.tr"
              className="mt-8 inline-flex items-center gap-2 rounded-[12px] border border-bronze px-6 py-3.5 font-body text-sm font-medium text-bronze transition-colors hover:bg-bronze hover:text-travertine active:scale-[0.98]"
            >
              <Instagram className="h-5 w-5" aria-hidden="true" />
              {site.handle}
            </a>
          </RevealItem>
        </Reveal>
      </div>
    </section>
  );
}
