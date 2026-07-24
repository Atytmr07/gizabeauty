// =============================================================================
// data/reviews.ts — REAL client reviews, verbatim.
//
// ⚠️ OWNER — COMPLIANCE NOTE:
//   • Only VERIFIED review text may be added here. Never paraphrase or invent a
//     quote, and never edit a client's wording into something they did not say.
//   • The site intentionally shows NO aggregate star score and NO review count,
//     because the studio is young and a small tally would undercut trust.
//     Once genuine reviews grow past roughly 15–20, you may switch on an
//     aggregate rating via SHOW_AGGREGATE below (and add aggregateRating to the
//     JSON-LD in app/layout.tsx at the same time).
// =============================================================================

export const SHOW_AGGREGATE = false;

export type Review = {
  name: string;
  time: string;
  text: string;
};

export const reviews: Review[] = [
  {
    name: "Hülya Başmıhçılar",
    time: "1 hafta önce",
    text: "Profesyonellik, hijyen ve kaliteli hizmeti bir arada sunan gerçekten özel bir işletme. Ukte Hanım'ın güler yüzü ve kullanılan ürünlerin kalitesi çok iyi.",
  },
  {
    name: "Sinem Üner",
    time: "1 ay önce",
    text: "İşletme sahibi inanılmaz güler yüzlü ve ilgiliydi. Yapılan işlemlerden çok memnun kaldım, her işlemi titizlikle yapıyorlar. Herkese tavsiye ederim.",
  },
  {
    name: "Ezgi Uysal",
    time: "1 ay önce",
    text: "İşletme sahibi çok tatlıydı, çok ilgililer. Sakarya'da daha önce çok güzellik merkezi denedim, ilk defa bu kadar memnun kaldım.",
  },
];
