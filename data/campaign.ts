// =============================================================================
// data/campaign.ts — Current promotional campaign.
//
// ⚠️⚠️ OWNER — READ THIS ⚠️⚠️
// These figures come from a TIME-LIMITED promotional post. Stale discount
// pricing on a live website creates real disputes with clients.
//   • When the campaign ends, set CAMPAIGN_ACTIVE = false. The entire Campaign
//     section AND its navbar link then disappear automatically — no other edit
//     needed.
//   • When prices change, update the rows below. Do NOT hardcode prices in JSX.
//   • The Diode Lazer price was NOT legible in the source post — it is left as a
//     "ask on WhatsApp" row on purpose. Do not invent a figure.
// =============================================================================

export const CAMPAIGN_ACTIVE = true;

export type CampaignRow = {
  name: string;
  // oldPrice/newPrice are display strings (already formatted in ₺).
  // When askOnWhatsApp is true, prices are omitted and a link is shown instead.
  oldPrice?: string;
  newPrice?: string;
  askOnWhatsApp?: boolean;
};

export const campaign = {
  label: "KAMPANYA",
  title: "Güncel Kampanyamız",
  rows: [
    {
      name: "Profesyonel Cilt Bakımı — Tek Seans",
      oldPrice: "4.000₺",
      newPrice: "2.000₺",
    },
    {
      name: "Profesyonel Cilt Bakımı — 6 Seans Paket",
      oldPrice: "20.000₺",
      newPrice: "10.000₺",
    },
    {
      name: "EMS Sport — 8 Seans Paket",
      oldPrice: "10.000₺",
      newPrice: "5.000₺",
    },
    {
      // Price not legible in the source post — do NOT invent a figure.
      name: "Diode Lazer Epilasyon",
      askOnWhatsApp: true,
    },
  ] satisfies CampaignRow[],
  disclaimer:
    "Kampanya fiyatları sınırlı süre için geçerlidir. Güncel fiyat ve uygunluk için bize yazın.",
  // WhatsApp deep link with the campaign pre-filled in the message.
  whatsapp:
    "https://wa.me/905322072307?text=Merhaba%2C%20g%C3%BCncel%20kampanyan%C4%B1zdan%20yararlanmak%20istiyorum.%20Bilgi%20alabilir%20miyim%3F",
  laserWhatsapp:
    "https://wa.me/905322072307?text=Merhaba%2C%20Diode%20Lazer%20Epilasyon%20kampanya%20fiyat%C4%B1n%C4%B1%20%C3%B6%C4%9Frenmek%20istiyorum.",
} as const;
