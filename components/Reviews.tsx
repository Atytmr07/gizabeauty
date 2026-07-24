"use client";

// components/Reviews.tsx — id="yorumlar"
// REAL reviews, verbatim, from data/reviews.ts. Mobile: horizontal snap-scroll
// carousel; desktop: 3-col grid.
//
// ⚠️ NO aggregate star score and NO review count are shown. The studio is young
// and a small tally would undercut the very trust this section builds. See
// data/reviews.ts for the SHOW_AGGREGATE flag to switch this on later, and the
// compliance note there: only verified review text may be added, never a
// paraphrased or invented quote.

import Sparkle from "./Sparkle";
import SectionLabel from "./SectionLabel";
import { Reveal, RevealItem } from "./Reveal";
import { reviews } from "@/data/reviews";

function ReviewCard({
  name,
  time,
  text,
}: {
  name: string;
  time: string;
  text: string;
}) {
  return (
    <article className="flex h-full flex-col rounded-[12px] border border-hairline bg-surface p-6 shadow-soft">
      {/* gold sparkle in place of a quote mark */}
      <Sparkle className="h-5 w-5 text-bronze-light" />
      <p className="mt-4 flex-1 font-body text-[15px] leading-8 text-espresso/90">
        {text}
      </p>
      <footer className="mt-5 border-t border-hairline pt-4">
        <p className="font-display text-lg text-espresso">{name}</p>
        <p className="mt-0.5 font-body text-xs text-muted">{time}</p>
      </footer>
    </article>
  );
}

export default function Reviews() {
  return (
    <section
      id="yorumlar"
      className="relative overflow-hidden bg-travertine py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <RevealItem>
            <SectionLabel>YORUMLAR — 03</SectionLabel>
          </RevealItem>
          <RevealItem as="div">
            <h2 className="mt-4 font-display text-espresso [font-size:clamp(2rem,5vw,3.25rem)] [line-height:1.1]">
              Danışanlarımız ne diyor?
            </h2>
          </RevealItem>
        </Reveal>

        {/* Desktop grid */}
        <Reveal
          as="ul"
          className="mt-12 hidden grid-cols-3 gap-5 sm:grid"
        >
          {reviews.map((r) => (
            <RevealItem as="article" key={r.name} className="h-full">
              <ReviewCard {...r} />
            </RevealItem>
          ))}
        </Reveal>

        {/* Mobile snap carousel */}
        <div className="mt-10 sm:hidden">
          <ul className="no-scrollbar snap-x-carousel flex gap-4 overflow-x-auto pb-2">
            {reviews.map((r) => (
              <li
                key={r.name}
                className="snap-item w-[85%] shrink-0 first:ml-0"
              >
                <ReviewCard {...r} />
              </li>
            ))}
          </ul>
          <p className="mt-3 text-center font-body text-xs text-muted">
            Kaydırarak diğer yorumları görebilirsiniz →
          </p>
        </div>
      </div>
    </section>
  );
}
