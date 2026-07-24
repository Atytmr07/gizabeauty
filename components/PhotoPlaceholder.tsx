// components/PhotoPlaceholder.tsx
// ⚠️ PLACEHOLDER PHOTOGRAPH — OWNER: replace each of these with a real photo.
// Only photographs are placeholders on this site; all UI/graphics are final.
// Renders a warm travertine panel with a subtle icon + caption so it never
// looks broken while the real image is missing. Environment / detail /
// application shots only — never before/after imagery (see compliance section).

import { ImageIcon } from "lucide-react";

type PhotoPlaceholderProps = {
  label: string;
  className?: string;
  // Short note describing what photo belongs here (guides the owner).
  hint?: string;
};

export default function PhotoPlaceholder({
  label,
  className = "",
  hint,
}: PhotoPlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={`${label} (yer tutucu görsel — stüdyo tarafından eklenecek)`}
      className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-stone text-muted ${className}`}
    >
      {/* faint diagonal weave so the empty state reads as intentional stone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, rgba(132,91,39,0.06) 0 2px, transparent 2px 14px)",
        }}
      />
      <ImageIcon className="mb-2 h-7 w-7 text-bronze-light" aria-hidden="true" />
      <span className="px-4 text-center font-body text-[11px] uppercase tracking-label text-bronze">
        {label}
      </span>
      {hint ? (
        <span className="mt-1 px-6 text-center font-body text-[10px] leading-snug text-muted">
          {hint}
        </span>
      ) : null}
    </div>
  );
}
