// Arch-shaped scalloped divider between bands, with a center medallion,
// instead of a hard straight edge.
export default function ScallopDivider({
  position = "top",
  color = "var(--ink)",
}: {
  position?: "top" | "bottom";
  color?: string;
}) {
  return (
    <div
      className={`absolute left-0 right-0 h-5 z-10 ${position === "top" ? "top-0" : "bottom-0"}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 400 20"
        preserveAspectRatio="none"
        className="w-full h-full"
        style={{ transform: position === "bottom" ? "rotate(180deg)" : undefined }}
      >
        <path
          d="M0 0 H400 V8 Q380 20 360 8 Q340 20 320 8 Q300 20 280 8 Q260 20 240 8 Q240 8 220 8 Q210 20 200 8 Q190 20 180 8 Q160 20 140 8 Q120 20 100 8 Q80 20 60 8 Q40 20 20 8 Q10 20 0 8 Z"
          fill={color}
        />
      </svg>
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        className="absolute left-1/2 -translate-x-1/2 text-gold"
        style={{ top: position === "top" ? 2 : undefined, bottom: position === "bottom" ? 2 : undefined }}
      >
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z"
        />
      </svg>
    </div>
  );
}
