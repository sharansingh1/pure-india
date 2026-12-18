// Thin gold line + center lotus/star medallion — "— ✦ —" style section break.
export default function SectionDivider({
  className = "",
  align = "center",
}: {
  className?: string;
  align?: "center" | "left";
}) {
  return (
    <div
      className={`flex items-center ${align === "center" ? "justify-center" : "justify-start"} gap-4 ${className}`}
      aria-hidden="true"
    >
      {align === "center" && (
        <span className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent to-gold/60" />
      )}
      <svg width="22" height="22" viewBox="0 0 24 24" className="text-gold shrink-0">
        <g fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z" />
          <circle cx="12" cy="12" r="2.5" fill="currentColor" />
        </g>
      </svg>
      <span
        className={`h-px w-16 sm:w-24 ${
          align === "center"
            ? "bg-gradient-to-l from-transparent to-gold/60"
            : "bg-gradient-to-r from-gold/60 to-transparent"
        }`}
      />
    </div>
  );
}
