// =============================================================================
// data/site.ts — Single typed source of truth for studio details.
// Owner: edit business facts here; every component reads from this file.
// =============================================================================

export const site = {
  name: "Giza Beauty Studio",
  wordmark: "GİZA",
  wordmarkSub: "BEAUTY • STUDIO",
  handle: "@gizabeauty.tr",
  instagram: "https://www.instagram.com/gizabeauty.tr/",

  // Brand voice — verbatim from the founder's own bio.
  brandLine: "Kendinin en iyi haline hoş geldin.",
  positioning: "Premium Beauty & Skin Care",

  founder: {
    name: "Uzm. Est. Ukte Hilal Ulus",
    role: "Kurucu · Uzman Estetisyen · Beauty Coach",
  },

  // Contact — real, working details.
  phoneDisplay: "0532 207 23 07",
  phoneE164: "+905322072307",
  // WhatsApp deep link with a friendly pre-filled Turkish message.
  whatsapp:
    "https://wa.me/905322072307?text=Merhaba%2C%20Giza%20Beauty%20Studio%27dan%20randevu%20almak%20istiyorum.",

  address: {
    full: "İstiklal Mah. Bulut Sk. No: 25, Daire: 9 — 54050 Serdivan / Sakarya",
    short: "Bulut Sokak No: 25, daire 9.",
    district: "Serdivan, Sakarya",
  },

  hours: {
    // The 09:00 OPENING time is confirmed by the studio.
    opening: "09:00",
    // ⚠️ OWNER TODO: The daily CLOSING time is NOT confirmed. Do not guess it.
    // Set the real closing time here and update the copy + JSON-LD openingHours
    // in app/layout.tsx before launch.
    closingConfirmed: false,
    display: "09:00'da açılıyoruz",
    note: "Randevu ile çalışıyoruz · 09:00'da açılıyoruz",
  },

  // Google Maps embed for the Contact section. Points at the Serdivan address.
  mapEmbedSrc:
    "https://www.google.com/maps?q=Bulut%20Sokak%20No%2025%20Serdivan%20Sakarya&output=embed",
} as const;

export type Site = typeof site;
