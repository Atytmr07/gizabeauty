import type { Metadata } from "next";
import { Forum, Hanken_Grotesk } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

// Display / Headings / Wordmark — a Roman inscriptional serif close to the logo.
const forum = Forum({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: "--font-forum",
  display: "swap",
});

// Body / UI — warm, quiet, highly legible sans.
const hanken = Hanken_Grotesk({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-hanken",
  display: "swap",
});

const siteUrl = "https://gizabeauty.tr";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Giza Beauty Studio | Serdivan Sakarya Cilt Bakımı, Lazer & Kaş",
  description:
    "Serdivan'da premium güzellik stüdyosu. Profesyonel cilt bakımı, hydrafacial, diode lazer epilasyon, microblading, kaş laminasyonu ve EMS bölgesel incelme. Randevu: 0532 207 23 07.",
  keywords: [
    "serdivan cilt bakımı",
    "sakarya lazer epilasyon",
    "serdivan microblading",
    "sakarya hydrafacial",
    "serdivan kaş laminasyonu",
    "serdivan güzellik stüdyosu",
    "EMS bölgesel incelme sakarya",
  ],
  authors: [{ name: site.founder.name }],
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: siteUrl,
    siteName: "Giza Beauty Studio",
    title: "Giza Beauty Studio | Serdivan Sakarya Cilt Bakımı, Lazer & Kaş",
    description:
      "Serdivan'da premium güzellik stüdyosu. Profesyonel cilt bakımı, hydrafacial, diode lazer epilasyon, microblading, kaş laminasyonu ve EMS bölgesel incelme.",
    images: [
      {
        // ⚠️ OWNER TODO: replace with a real 1200×630 studio/logo OG image.
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Giza Beauty Studio — Serdivan, Sakarya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Giza Beauty Studio | Serdivan Sakarya Cilt Bakımı, Lazer & Kaş",
    description:
      "Serdivan'da premium güzellik stüdyosu. Cilt bakımı, lazer epilasyon, microblading, kaş tasarımı ve EMS bölgesel incelme.",
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
};

// -----------------------------------------------------------------------------
// JSON-LD structured data — type "BeautySalon".
// NOTE: aggregateRating is intentionally OMITTED. The studio is young with very
// few reviews; publishing a tally would undercut the trust this site is built
// to carry. Add aggregateRating here only once the review count is substantial.
// ⚠️ OWNER TODO: openingHours below reflects only the CONFIRMED 09:00 opening.
// Set the real daily closing time before launch.
// -----------------------------------------------------------------------------
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: "Giza Beauty Studio",
  image: `${siteUrl}/og-image.jpg`,
  description:
    "Serdivan'da premium güzellik stüdyosu. Profesyonel cilt bakımı, hydrafacial, diode lazer epilasyon, microblading, kaş laminasyonu ve EMS bölgesel incelme.",
  url: siteUrl,
  telephone: site.phoneE164,
  priceRange: "₺₺",
  address: {
    "@type": "PostalAddress",
    streetAddress: "İstiklal Mah. Bulut Sk. No: 25, Daire: 9",
    addressLocality: "Serdivan",
    addressRegion: "Sakarya",
    postalCode: "54050",
    addressCountry: "TR",
  },
  sameAs: [site.instagram],
  // ⚠️ OWNER TODO: confirm/complete the daily closing time (opens is confirmed).
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={`${forum.variable} ${hanken.variable}`}>
      <body className="stone-texture stone-mottle bg-travertine text-espresso antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
