// =============================================================================
// data/applications.ts — The eleven listed applications, grouped by family.
// Owner: edit descriptions here. COMPLIANCE: descriptions say what the
// application IS, never what it will guarantee. No "tedavi", no outcome
// promises, no superlatives. (See section 2 of the brief.)
// =============================================================================

import type { LucideIcon } from "lucide-react";
import {
  Sparkles,
  Droplets,
  ScanFace,
  Feather,
  Brush,
  Layers,
  Pencil,
  Zap,
  Activity,
  Waves,
  HandHeart,
} from "lucide-react";

export type Application = {
  name: string;
  description: string;
  icon: LucideIcon;
};

export type ApplicationGroup = {
  key: string;
  label: string;
  intro: string;
  items: Application[];
};

export const applicationGroups: ApplicationGroup[] = [
  {
    key: "cilt",
    label: "CİLT",
    intro: "Cildinizi tanıyarak planladığımız bakım uygulamaları.",
    items: [
      {
        name: "Profesyonel Cilt Bakımı",
        description:
          "Cilt tipinize göre planlanan temizlik, canlandırma ve bakım seansı.",
        icon: Sparkles,
      },
      {
        name: "Hydrafacial",
        description:
          "Cildi arındıran ve nemlendiren, adım adım uygulanan bakım protokolü.",
        icon: Droplets,
      },
      {
        name: "Akne Odaklı Cilt Bakımı",
        description:
          "Akneye eğilimli ciltler için kişiye özel planlanan bakım uygulaması.",
        icon: ScanFace,
      },
    ],
  },
  {
    key: "kas",
    label: "KAŞ & KALICI MAKYAJ",
    intro: "Yüz hatlarınıza uygun kaş tasarımı ve kalıcı makyaj uygulamaları.",
    items: [
      {
        name: "Microblading",
        description:
          "Kıl tekniğiyle kaşlara doğal görünüm veren kalıcı makyaj uygulaması.",
        icon: Feather,
      },
      {
        name: "Kalıcı Makyaj",
        description:
          "Kaş, göz veya dudak için yüz hatlarınıza göre planlanan uygulama.",
        icon: Brush,
      },
      {
        name: "Kaş Laminasyonu",
        description:
          "Kaş kıllarını düzenleyerek dolgun ve bakımlı bir görünüm veren uygulama.",
        icon: Layers,
      },
      {
        name: "Kaş Şekillendirme & İpek Kaş",
        description:
          "Yüz simetrinize uygun kaş şekillendirme ve ipek kaş uygulaması.",
        icon: Pencil,
      },
    ],
  },
  {
    key: "vucut",
    label: "VÜCUT",
    intro: "Vücut bakımı ve bölgesel çalışma uygulamaları.",
    items: [
      {
        name: "Diode Lazer Epilasyon",
        description:
          "Diode lazer teknolojisiyle uygulanan, kişiye özel planlanan epilasyon seansları.",
        icon: Zap,
      },
      {
        name: "EMS Bölgesel İncelme",
        description:
          "EMS Sport cihazıyla bölgesel çalışmayı destekleyen uygulama seansları.",
        icon: Activity,
      },
      {
        name: "Selülit Bakımı",
        description:
          "Cilt görünümünü desteklemeye yönelik planlanan bölgesel bakım uygulaması.",
        icon: Waves,
      },
      {
        name: "Masaj",
        description:
          "Rahatlamaya yönelik, ihtiyacınıza göre planlanan masaj uygulaması.",
        icon: HandHeart,
      },
    ],
  },
];

// Kept for completeness — a flat list of all eleven application names.
export const allApplications = applicationGroups.flatMap((g) =>
  g.items.map((i) => i.name),
);
