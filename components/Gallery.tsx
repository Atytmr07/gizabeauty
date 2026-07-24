"use client";

// components/Gallery.tsx — id="galeri"
// Environment / detail / application shots ONLY. Per compliance section 2: no
// before/after imagery and no "öncesi / sonrası" labels anywhere.
//
// GRID BOŞLUK KURALI: item count is owner-editable, so we use CSS COLUMNS
// (columns-1 sm:columns-2 lg:columns-3) with break-inside-avoid — this masonry
// approach never leaves empty cells or hanging items at any width (375/768/1280).
// Owner: add or remove items freely in galleryItems below; the layout stays gap-free.

import { Instagram } from "lucide-react";
import SectionLabel from "./SectionLabel";
import { Reveal, RevealItem } from "./Reveal";
import PhotoPlaceholder from "./PhotoPlaceholder";
import { site } from "@/data/site";

// ⚠️ PLACEHOLDER images — owner replaces each with a real photo. Varied aspect
// ratios give the masonry its rhythm; captions become the small chip on each card.
const galleryItems: { caption: string; aspect: string; hint: string }[] = [
  { caption: "STÜDYOMUZ", aspect: "aspect-[4/5]", hint: "Stüdyo iç mekân" },
  { caption: "CİLT BAKIMI", aspect: "aspect-[4/3]", hint: "Bakım uygulaması detayı" },
  { caption: "KAŞ TASARIMI", aspect: "aspect-[3/4]", hint: "Kaş tasarımı detayı" },
  { caption: "LAZER", aspect: "aspect-[4/3]", hint: "Lazer epilasyon alanı" },
  { caption: "EMS", aspect: "aspect-[4/5]", hint: "EMS bölgesel çalışma alanı" },
  { caption: "STÜDYOMUZ", aspect: "aspect-[4/3]", hint: "Karşılama / bekleme alanı" },
  { caption: "CİLT BAKIMI", aspect: "aspect-[3/4]", hint: "Ürün ve uygulama detayı" },
  { caption: "KAŞ TASARIMI", aspect: "aspect-[4/3]", hint: "İpek kaş detayı" },
  { caption: "STÜDYOMUZ", aspect: "aspect-[4/5]", hint: "Sakin, özel köşe" },
];

export default function Gallery() {
  return (
    <section
      id="galeri"
      className="relative overflow-hidden bg-stone py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <RevealItem>
            <SectionLabel>GALERİ — 05</SectionLabel>
          </RevealItem>
          <RevealItem as="div">
            <h2 className="mt-4 font-display text-espresso [font-size:clamp(2rem,5vw,3.25rem)] [line-height:1.1]">
              Stüdyodan
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="mt-4 font-body text-base leading-8 text-muted">
              Serdivan'daki stüdyomuzdan mekân ve uygulama detayları.
            </p>
          </RevealItem>
        </Reveal>

        {/* CSS columns masonry — gap-free at every width. */}
        <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {galleryItems.map((item, i) => (
            <figure
              key={i}
              className="group mb-4 break-inside-avoid overflow-hidden rounded-[12px] border border-hairline shadow-soft"
            >
              <div className={`relative ${item.aspect} w-full overflow-hidden`}>
                <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                  <PhotoPlaceholder label={item.caption} hint={item.hint} />
                </div>
                {/* caption chip */}
                <figcaption className="absolute bottom-3 left-3 rounded-full bg-espresso/80 px-3 py-1 font-body text-[10px] uppercase tracking-label text-travertine backdrop-blur-sm">
                  {item.caption}
                </figcaption>
              </div>
            </figure>
          ))}
        </div>

        {/* Instagram call-out */}
        <Reveal className="mt-10 text-center">
          <RevealItem>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram'da @gizabeauty.tr"
              className="inline-flex items-center gap-2 rounded-[12px] border border-bronze px-6 py-3.5 font-body text-sm font-medium text-bronze transition-colors hover:bg-bronze hover:text-travertine active:scale-[0.98]"
            >
              <Instagram className="h-5 w-5" aria-hidden="true" />
              Daha fazlası için {site.handle}
            </a>
          </RevealItem>
        </Reveal>
      </div>
    </section>
  );
}
