# Giza Beauty Studio — Web Sitesi

Serdivan / Sakarya'daki **Giza Beauty • Studio** için premium, mobil öncelikli
tek sayfa tanıtım sitesi. Next.js (App Router) + TypeScript + Tailwind CSS +
Framer Motion.

## Çalıştırma

```bash
npm install
npm run dev
```

Tarayıcıda `http://localhost:3000` adresini açın.

## Sahibi İçin — Yayına Almadan Önce Yapılacaklar (TODO)

Kod içinde `⚠️ OWNER TODO` etiketiyle işaretlenmiştir:

1. **Fotoğraflar** — `components/PhotoPlaceholder` ile işaretli tüm yer tutucu
   görselleri gerçek stüdyo / uygulama / portre fotoğraflarıyla değiştirin.
   (Öncesi/sonrası görseli KULLANMAYIN.)
2. **Kapanış saati** — Günlük kapanış saati doğrulanmadı. `data/site.ts`,
   `components/Contact.tsx` ve `app/layout.tsx` (JSON-LD) içinde güncelleyin.
3. **Kampanya** — `data/campaign.ts` içindeki `CAMPAIGN_ACTIVE` bayrağı.
   Kampanya bitince `false` yapın; fiyatlar değişince satırları güncelleyin.
   Diode Lazer fiyatı kaynakta okunamadığı için bilerek boş bırakılmıştır.
4. **Uzman bio & sertifikalar** — `components/Practitioner.tsx` içindeki metni
   kendi sözlerinizle değiştirin ve gerçek eğitim/sertifikalarınızı ekleyin.
5. **Yorumlar** — `data/reviews.ts`. Yalnızca doğrulanmış yorum eklenebilir.
   Yorum sayısı ~15–20'yi geçince `SHOW_AGGREGATE` ile puan gösterilebilir.
6. **Mevzuat** — Uygulama açıklamaları ve zorunlu bilgilendirme metni, güncel
   Sağlık Bakanlığı / Reklam Kurulu kurallarına göre bir kez daha kontrol
   edilmelidir. (Kod içinde ilgili yerlerde not düşülmüştür.)
7. **OG görseli** — `public/og-image.jpg` (1200×630) ekleyin.

## Yapı

- `app/` — layout (font, metadata, JSON-LD), sayfa, global stiller
- `components/` — tüm bölüm ve arayüz bileşenleri
- `data/` — `site.ts`, `applications.ts`, `campaign.ts`, `reviews.ts`
  (tek doğruluk kaynağı — içerik buradan düzenlenir)
