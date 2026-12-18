// Jali (lattice) pattern tiling background — pure SVG <pattern>, 4-8% opacity.
export default function JaliBackground({
  opacity = 0.06,
  className = "",
}: {
  opacity?: number;
  className?: string;
}) {
  const patternId = "jali-pattern";
  return (
    <svg
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      aria-hidden="true"
      style={{ opacity }}
    >
      <defs>
        <pattern id={patternId} width="64" height="64" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="var(--gold)" strokeWidth="1">
            <path d="M32 0 L64 32 L32 64 L0 32 Z" />
            <circle cx="32" cy="32" r="14" />
            <path d="M32 14 L50 32 L32 50 L14 32 Z" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}
