import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Applications from "@/components/Applications";
import Campaign from "@/components/Campaign";
import Practitioner from "@/components/Practitioner";
import Reviews from "@/components/Reviews";
import Studio from "@/components/Studio";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import SparkleDivider from "@/components/SparkleDivider";
import { CAMPAIGN_ACTIVE } from "@/data/campaign";

// Page-level metadata (complements the site-wide metadata in app/layout.tsx).
export const metadata: Metadata = {
  title: "Giza Beauty Studio | Serdivan Sakarya Cilt Bakımı, Lazer & Kaş",
  description:
    "Serdivan'da premium güzellik stüdyosu. Profesyonel cilt bakımı, hydrafacial, diode lazer epilasyon, microblading, kaş laminasyonu ve EMS bölgesel incelme. Randevu: 0532 207 23 07.",
};

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />

        <SparkleDivider />
        <Applications />

        {/*
          Campaign renders ONLY when CAMPAIGN_ACTIVE is true (data/campaign.ts).
          When switched off, the section and its divider disappear entirely.
        */}
        {CAMPAIGN_ACTIVE && (
          <>
            <SparkleDivider />
            <Campaign />
          </>
        )}

        <SparkleDivider />
        <Practitioner />

        <SparkleDivider />
        <Reviews />

        {/* Studio (espresso band) — no divider needed against the dark band. */}
        <Studio />

        <SparkleDivider />
        <Gallery />

        <SparkleDivider />
        <Contact />
      </main>

      <Footer />
      <WhatsAppFab />
    </>
  );
}
