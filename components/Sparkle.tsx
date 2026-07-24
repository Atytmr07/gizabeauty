// components/Sparkle.tsx
// The four-point sparkle glyph from above the "İ" in the logo. Used as the
// bullet before every section label and inside dividers.

type SparkleProps = {
  className?: string;
  title?: string;
};

export default function Sparkle({ className, title }: SparkleProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      {/* Concave four-point star — thin, elegant, botanical-gold feel. */}
      <path d="M12 0 C12.7 5.9 18.1 11.3 24 12 C18.1 12.7 12.7 18.1 12 24 C11.3 18.1 5.9 12.7 0 12 C5.9 11.3 11.3 5.9 12 0 Z" />
    </svg>
  );
}
