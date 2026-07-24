// components/SectionLabel.tsx
// The uppercase, wide-tracked label that opens every section, preceded by the
// four-point sparkle glyph.

import Sparkle from "./Sparkle";

type SectionLabelProps = {
  children: string;
  className?: string;
  tone?: "bronze" | "travertine";
};

export default function SectionLabel({
  children,
  className = "",
  tone = "bronze",
}: SectionLabelProps) {
  const color = tone === "bronze" ? "text-bronze" : "text-travertine";
  return (
    <span
      className={`inline-flex items-center gap-2.5 font-body text-xs uppercase tracking-label ${color} ${className}`}
    >
      <Sparkle className="h-3 w-3 shrink-0" />
      <span>{children}</span>
    </span>
  );
}
