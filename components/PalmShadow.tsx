// components/PalmShadow.tsx
// THE STRUCTURAL SIGNATURE — soft palm-frond shadow falling across a corner,
// straight from the real logo. Layered inline SVG fronds, heavily blurred, at
// 8–14% opacity in warm taupe (#C3AC8B). Sits over the top corner of the Hero,
// the About/Studio band and the Footer, and drifts almost imperceptibly.
// It should read as real sunlight through leaves, not as a graphic.

type Corner = "top-left" | "top-right" | "bottom-left" | "bottom-right";

type PalmShadowProps = {
  corner?: Corner;
  // 0.08–0.14 per the brief.
  opacity?: number;
  className?: string;
  // A little smaller/larger depending on the band it sits in.
  size?: number;
};

const cornerClasses: Record<Corner, string> = {
  "top-left": "top-0 left-0 origin-top-left",
  "top-right": "top-0 right-0 origin-top-right scale-x-[-1]",
  "bottom-left": "bottom-0 left-0 origin-bottom-left scale-y-[-1]",
  "bottom-right": "bottom-0 right-0 origin-bottom-right scale-x-[-1] scale-y-[-1]",
};

let filterSeq = 0;

export default function PalmShadow({
  corner = "top-left",
  opacity = 0.12,
  className = "",
  size = 620,
}: PalmShadowProps) {
  // Unique filter id per instance so multiple overlays never collide.
  const fid = `palm-blur-${filterSeq++}`;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute z-[1] select-none ${cornerClasses[corner]} ${className}`}
      style={{ width: size, height: size, maxWidth: "85vw", maxHeight: "85vw" }}
    >
      <div className="h-full w-full animate-palm-drift will-change-transform">
        <svg
          viewBox="0 0 400 400"
          className="h-full w-full"
          style={{ opacity }}
          fill="#C3AC8B"
        >
          <defs>
            <filter
              id={fid}
              x="-30%"
              y="-30%"
              width="160%"
              height="160%"
              colorInterpolationFilters="sRGB"
            >
              <feGaussianBlur stdDeviation="9" />
            </filter>
          </defs>

          <g filter={`url(#${fid})`}>
            {/* Frond 1 — long, sweeping from the corner. */}
            <PalmFrond
              cx={40}
              cy={30}
              rotate={28}
              length={300}
              leaflets={11}
              spread={16}
            />
            {/* Frond 2 — a second, shorter blade crossing the first. */}
            <PalmFrond
              cx={30}
              cy={60}
              rotate={54}
              length={250}
              leaflets={9}
              spread={14}
            />
            {/* Frond 3 — a small filler blade for dappled depth. */}
            <PalmFrond
              cx={70}
              cy={20}
              rotate={12}
              length={210}
              leaflets={8}
              spread={13}
            />
          </g>
        </svg>
      </div>
    </div>
  );
}

// A single palm frond: a central rachis with paired leaflets fanning out.
function PalmFrond({
  cx,
  cy,
  rotate,
  length,
  leaflets,
  spread,
}: {
  cx: number;
  cy: number;
  rotate: number;
  length: number;
  leaflets: number;
  spread: number;
}) {
  const paths: JSX.Element[] = [];
  for (let i = 1; i <= leaflets; i++) {
    const t = i / (leaflets + 1);
    const bx = t * length; // position along the rachis
    // Leaflets get shorter toward the tip.
    const leafLen = spread * (1.6 - t) * 3.4;
    // Upper leaflet
    paths.push(
      <path
        key={`u${i}`}
        d={`M ${bx} 0 Q ${bx + leafLen * 0.5} ${-leafLen * 0.55} ${
          bx + leafLen
        } ${-leafLen * 0.9}`}
        stroke="#C3AC8B"
        strokeWidth={5.5}
        strokeLinecap="round"
        fill="none"
      />,
    );
    // Lower leaflet
    paths.push(
      <path
        key={`l${i}`}
        d={`M ${bx} 0 Q ${bx + leafLen * 0.5} ${leafLen * 0.55} ${
          bx + leafLen
        } ${leafLen * 0.9}`}
        stroke="#C3AC8B"
        strokeWidth={5.5}
        strokeLinecap="round"
        fill="none"
      />,
    );
  }
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rotate})`}>
      {/* Rachis */}
      <path
        d={`M 0 0 L ${length} 0`}
        stroke="#C3AC8B"
        strokeWidth={6}
        strokeLinecap="round"
        fill="none"
      />
      {paths}
    </g>
  );
}
