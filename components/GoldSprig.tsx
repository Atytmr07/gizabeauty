// components/GoldSprig.tsx
// Fine gold botanical sprig from the logo. Used to frame portraits, the
// campaign card and the practitioner arch. Decorative only.

type GoldSprigProps = {
  className?: string;
  // Mirror horizontally so a pair can frame both sides of an element.
  flip?: boolean;
  strokeWidth?: number;
};

export default function GoldSprig({
  className,
  flip = false,
  strokeWidth = 1.2,
}: GoldSprigProps) {
  return (
    <svg
      viewBox="0 0 120 220"
      className={className}
      fill="none"
      aria-hidden="true"
      focusable="false"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <g
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Main stem, a gentle inward arc. */}
        <path d="M60 6 C40 46 34 96 40 146 C44 178 54 200 60 214" />
        {/* Leaf pairs down the stem. */}
        <path d="M46 40 C30 34 20 40 12 54 C28 56 40 52 48 44" />
        <path d="M42 74 C26 70 16 78 10 92 C26 92 38 86 45 78" />
        <path d="M40 108 C24 106 15 116 11 130 C27 128 38 120 44 112" />
        <path d="M42 142 C28 144 20 154 18 168 C32 162 42 152 46 144" />
        {/* Small berries / buds. */}
        <circle cx="52" cy="26" r="2.4" />
        <circle cx="47" cy="58" r="2.1" />
        <circle cx="45" cy="92" r="2.1" />
      </g>
    </svg>
  );
}
