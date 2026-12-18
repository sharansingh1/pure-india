// Small paisley/lotus corner ornament — pure inline SVG, no assets.
const ROTATIONS = {
  "top-left": "rotate(0deg)",
  "top-right": "rotate(90deg) scaleX(-1)",
  "bottom-right": "rotate(180deg)",
  "bottom-left": "rotate(-90deg) scaleX(-1)",
} as const;

export type Corner = keyof typeof ROTATIONS;

const POSITIONS: Record<Corner, string> = {
  "top-left": "top-1.5 left-1.5",
  "top-right": "top-1.5 right-1.5",
  "bottom-right": "bottom-1.5 right-1.5",
  "bottom-left": "bottom-1.5 left-1.5",
};

export default function CornerFlourish({
  corner,
  size = 28,
  className = "",
}: {
  corner: Corner;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      className={`absolute pointer-events-none text-gold ${POSITIONS[corner]} ${className}`}
      style={{ transform: ROTATIONS[corner] }}
      aria-hidden="true"
    >
      <path
        d="M2 2 Q2 18 18 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        opacity="0.8"
      />
      <path
        d="M2 2 C 10 2, 10 10, 2 10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.6"
      />
      <path
        d="M18 18 C 10 18, 10 30, 2 26 C 8 24, 8 20, 2 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.55"
      />
      <circle cx="2" cy="2" r="2" fill="currentColor" opacity="0.9" />
    </svg>
  );
}
