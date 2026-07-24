"use client";

// components/Campaign.tsx — id="kampanya"
// A single featured card framed by the gold sprig, showing the studio's OWN
// published campaign prices from data/campaign.ts (behind CAMPAIGN_ACTIVE).
//
// ⚠️ OWNER: prices are TIME-LIMITED and live in data/campaign.ts. Update or
// switch off (CAMPAIGN_ACTIVE = false) there when the campaign ends — stale
// discount pricing on a live site causes real disputes with clients. Never
// hardcode prices in this JSX. The Diode Lazer figure was not legible in the
// source and is intentionally an "ask on WhatsApp" row.

import { MessageCircle, ArrowRight } from "lucide-react";
import SectionLabel from "./SectionLabel";
import { Reveal, RevealItem } from "./Reveal";
import GoldSprig from "./GoldSprig";
import { CAMPAIGN_ACTIVE, campaign } from "@/data/campaign";

export default function Campaign() {
  // Belt-and-braces: also guarded where it is rendered in page.tsx.
  if (!CAMPAIGN_ACTIVE) return null;

  return (
    <section
      id="kampanya"
      className="relative overflow-hidden bg-travertine py-20 sm:py-28"
    >
      <div className="mx-auto max-w-3xl px-6">
        <Reveal className="text-center">
          <RevealItem>
            <SectionLabel className="justify-center">
              {campaign.label}
            </SectionLabel>
          </RevealItem>
          <RevealItem as="div">
            <h2 className="mt-4 font-display text-espresso [font-size:clamp(2rem,5vw,3.25rem)] [line-height:1.1]">
              {campaign.title}
            </h2>
          </RevealItem>
        </Reveal>

        {/* Featured card */}
        <Reveal className="relative mt-10">
          <RevealItem className="relative">
            {/* Gold sprig frame */}
            <GoldSprig className="pointer-events-none absolute -left-6 -top-7 z-10 hidden h-40 w-24 text-bronze-mid sm:block" />
            <GoldSprig
              className="pointer-events-none absolute -bottom-7 -right-6 z-10 hidden h-40 w-24 text-bronze-mid sm:block"
              flip
            />

            <div className="relative overflow-hidden rounded-[14px] border-2 border-bronze bg-panel p-7 shadow-warm sm:p-9">
              <ul className="divide-y divide-hairline">
                {campaign.rows.map((row) => (
                  <li
                    key={row.name}
                    className="flex flex-col gap-2 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                  >
                    <span className="font-body text-sm leading-6 text-espresso sm:text-base">
                      {row.name}
                    </span>

                    {row.askOnWhatsApp ? (
                      <a
                        href={campaign.laserWhatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1.5 font-body text-sm font-medium text-bronze underline decoration-bronze-light underline-offset-4 hover:text-bronze-mid"
                        aria-label="Diode Lazer Epilasyon kampanya fiyatı için WhatsApp'tan yazın"
                      >
                        Kampanya fiyatı için WhatsApp'tan yazın
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="flex shrink-0 items-center gap-3">
                        <span className="tnum font-body text-sm text-muted line-through">
                          {row.oldPrice}
                        </span>
                        <ArrowRight
                          className="h-4 w-4 text-bronze-light"
                          aria-hidden="true"
                        />
                        <span className="tnum font-display text-xl text-bronze">
                          {row.newPrice}
                        </span>
                      </span>
                    )}
                  </li>
                ))}
              </ul>

              {/* CTA on the card */}
              <a
                href={campaign.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kampanyadan yararlanmak için WhatsApp'tan yazın"
                className="cta-sheen mt-7 inline-flex w-full items-center justify-center gap-2 rounded-[12px] bg-bronze px-6 py-4 font-body text-base font-medium text-travertine shadow-warm transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Kampanyadan Yararlanmak İçin Yaz
              </a>
            </div>
          </RevealItem>

          <RevealItem>
            <p className="mt-5 text-center font-body text-xs leading-6 text-muted">
              {campaign.disclaimer}
            </p>
          </RevealItem>
        </Reveal>
      </div>
    </section>
  );
}
