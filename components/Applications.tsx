"use client";

// components/Applications.tsx — id="uygulamalar"
// Deeper-stone band. The eleven listed applications grouped into three families
// (CİLT / KAŞ & KALICI MAKYAJ / VÜCUT). Each card describes what the application
// IS, never what it guarantees (compliance section 2). No prices here.

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import SectionLabel from "./SectionLabel";
import { Reveal, RevealItem } from "./Reveal";
import GoldSprig from "./GoldSprig";
import { applicationGroups } from "@/data/applications";
import { site } from "@/data/site";

export default function Applications() {
  return (
    <section
      id="uygulamalar"
      className="relative overflow-hidden bg-stone py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Heading */}
        <Reveal className="max-w-2xl">
          <RevealItem>
            <SectionLabel>UYGULAMALAR — 01</SectionLabel>
          </RevealItem>
          <RevealItem as="div">
            <h2 className="mt-4 font-display text-espresso [font-size:clamp(2rem,5vw,3.25rem)] [line-height:1.1]">
              Uygulamalarımız
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="mt-4 font-body text-base leading-8 text-muted">
              Serdivan'daki stüdyomuzda cilt bakımından kaş tasarımına, lazer
              epilasyondan bölgesel incelmeye kadar tüm uygulamalar kişiye özel
              analizle planlanır.
            </p>
          </RevealItem>
        </Reveal>

        {/* Groups */}
        <div className="mt-14 space-y-14">
          {applicationGroups.map((group) => (
            <div key={group.key}>
              <Reveal className="mb-6 flex items-baseline gap-4">
                <RevealItem>
                  <h3 className="font-display text-xl uppercase tracking-[0.18em] text-bronze sm:text-2xl">
                    {group.label}
                  </h3>
                </RevealItem>
                <RevealItem className="hidden flex-1 sm:block">
                  <span className="block h-px w-full bg-hairline" />
                </RevealItem>
                <RevealItem className="hidden sm:block">
                  <span className="font-body text-xs text-muted">
                    {group.intro}
                  </span>
                </RevealItem>
              </Reveal>

              <Reveal
                as="ul"
                className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
              >
                {group.items.map((app) => {
                  const Icon = app.icon;
                  return (
                    <RevealItem as="article" key={app.name} className="h-full">
                      <motion.div
                        whileHover={{ y: -4 }}
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 22,
                        }}
                        className="group relative h-full overflow-hidden rounded-[12px] border border-hairline bg-surface p-6 transition-colors hover:border-bronze-light hover:shadow-warm"
                      >
                        {/* corner sprig fades in on hover */}
                        <GoldSprig
                          className="pointer-events-none absolute -right-3 -top-4 h-24 w-14 text-bronze-light opacity-0 transition-opacity duration-500 group-hover:opacity-40"
                          flip
                        />
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] bg-stone text-bronze transition-colors group-hover:bg-bronze group-hover:text-travertine">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <h4 className="mt-4 font-display text-lg text-espresso">
                          {app.name}
                        </h4>
                        <p className="mt-2 font-body text-sm leading-7 text-muted">
                          {app.description}
                        </p>
                      </motion.div>
                    </RevealItem>
                  );
                })}
              </Reveal>
            </div>
          ))}
        </div>

        {/*
          COMPLIANCE DISCLAIMER — verbatim, required here and in the Footer.
          ⚠️ OWNER TODO: confirm this wording against current Sağlık Bakanlığı /
          advertising-board (Reklam Kurulu) requirements before launch.
        */}
        <Reveal className="mt-12">
          <RevealItem>
            <p className="max-w-3xl font-body text-xs leading-6 text-muted">
              Uygulamalarımız kişiye özel analiz sonrası planlanır; sonuçlar
              kişiden kişiye değişiklik gösterebilir. Sağlık durumunuza dair
              endişeleriniz varsa uygulama öncesinde hekiminize danışmanız
              önerilir.
            </p>
          </RevealItem>
        </Reveal>

        {/* Closing bronze bar */}
        <Reveal className="mt-10">
          <RevealItem>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-sheen group flex flex-col items-start justify-between gap-4 rounded-[12px] bg-bronze px-7 py-6 text-travertine shadow-warm transition-transform hover:scale-[1.01] sm:flex-row sm:items-center"
              aria-label="Size hangi uygulamanın uygun olduğunu öğrenmek için WhatsApp'tan yazın"
            >
              <span className="font-body text-base leading-7 sm:text-lg">
                Size hangi uygulamanın uygun olduğunu analiz sonrası birlikte
                belirliyoruz — WhatsApp'tan yazın →
              </span>
              <span className="inline-flex shrink-0 items-center gap-2 rounded-[10px] bg-travertine/15 px-4 py-2.5 font-body text-sm font-medium">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </span>
            </a>
          </RevealItem>
        </Reveal>
      </div>
    </section>
  );
}
