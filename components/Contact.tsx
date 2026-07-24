"use client";

// components/Contact.tsx — id="iletisim"
// PRIMARY ACTION = WhatsApp handoff. NO booking backend, NO payment, NO form.
// Two columns (stacked on mobile): info list + Google Map iframe.

import { MapPin, Phone, Clock, Instagram, MessageCircle } from "lucide-react";
import SectionLabel from "./SectionLabel";
import { Reveal, RevealItem } from "./Reveal";
import { site } from "@/data/site";

export default function Contact() {
  return (
    <section
      id="iletisim"
      className="relative overflow-hidden bg-travertine py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <RevealItem>
            <SectionLabel>İLETİŞİM — 06</SectionLabel>
          </RevealItem>
          <RevealItem as="div">
            <h2 className="mt-4 font-display text-espresso [font-size:clamp(2rem,5vw,3.25rem)] [line-height:1.1]">
              Randevunuzu oluşturalım
            </h2>
          </RevealItem>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Left: info + CTAs */}
          <Reveal className="order-2 lg:order-1">
            <RevealItem as="ul" className="space-y-6">
              <InfoRow icon={<MapPin className="h-5 w-5" />} title="Adres">
                {site.address.full}
              </InfoRow>
              <InfoRow
                icon={<Phone className="h-5 w-5" />}
                title="WhatsApp / Telefon"
              >
                <a
                  href={`tel:${site.phoneE164}`}
                  className="text-bronze hover:underline"
                >
                  {site.phoneDisplay}
                </a>
              </InfoRow>
              {/*
                ⚠️ OWNER TODO: the daily CLOSING time is NOT confirmed. Only the
                09:00 opening is known. Set the real closing time here (and in
                data/site.ts + the JSON-LD in app/layout.tsx) before launch.
              */}
              <InfoRow
                icon={<Clock className="h-5 w-5" />}
                title="Çalışma Saatleri"
              >
                {site.hours.display}
              </InfoRow>
              <InfoRow
                icon={<Instagram className="h-5 w-5" />}
                title="Instagram"
              >
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-bronze hover:underline"
                >
                  {site.handle}
                </a>
              </InfoRow>
            </RevealItem>

            {/* Notice + helper + CTAs */}
            <RevealItem>
              <div className="mt-9 rounded-[12px] border border-bronze bg-surface px-5 py-4 font-body text-sm leading-7 text-espresso">
                Randevu ile çalışıyoruz. Lütfen gelmeden önce bizimle iletişime
                geçin.
              </div>
            </RevealItem>

            <RevealItem>
              <p className="mt-6 font-body text-sm leading-7 text-muted">
                Hangi uygulamayla ilgilendiğinizi belirtirseniz, size uygun planı
                ve süreyi hemen çıkarabiliriz.
              </p>
            </RevealItem>

            <RevealItem>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp'tan randevu al"
                  className="cta-sheen inline-flex flex-1 items-center justify-center gap-2 rounded-[12px] bg-bronze px-6 py-4 font-body text-base font-medium text-travertine shadow-warm transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  WhatsApp'tan Randevu Al
                </a>
                <a
                  href={`tel:${site.phoneE164}`}
                  aria-label={`Hemen ara: ${site.phoneDisplay}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-[12px] border border-bronze px-6 py-4 font-body text-base font-medium text-bronze transition-colors hover:bg-bronze/5 active:scale-[0.98]"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  Hemen Ara
                </a>
              </div>
            </RevealItem>
          </Reveal>

          {/* Right: map */}
          <Reveal className="order-1 lg:order-2">
            <RevealItem>
              <div className="overflow-hidden rounded-[14px] border border-hairline shadow-warm">
                <iframe
                  src={site.mapEmbedSrc}
                  title="Giza Beauty Studio konumu — Bulut Sokak No: 25, Serdivan / Sakarya"
                  className="h-72 w-full sm:h-80 lg:h-full lg:min-h-[26rem]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <p className="mt-3 font-body text-sm text-muted">
                {site.address.short} Stüdyomuz bir bina içindeki daire olduğundan
                gözden kaçabilir — kolayca bulmanız için not düştük.
              </p>
            </RevealItem>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-4">
      <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-surface text-bronze">
        {icon}
      </span>
      <div>
        <p className="font-body text-xs uppercase tracking-label text-muted">
          {title}
        </p>
        <p className="mt-1 font-body text-[15px] leading-7 text-espresso">
          {children}
        </p>
      </div>
    </li>
  );
}
