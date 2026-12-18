// Small eyebrow label flanked by tiny gold diamonds.
export default function Eyebrow({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <svg width="8" height="8" viewBox="0 0 8 8" className="text-gold shrink-0" aria-hidden="true">
        <rect x="0" y="0" width="8" height="8" fill="currentColor" transform="rotate(45 4 4)" />
      </svg>
      <span className="text-gold text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] uppercase font-montserrat text-center">
        {children}
      </span>
      <svg width="8" height="8" viewBox="0 0 8 8" className="text-gold shrink-0" aria-hidden="true">
        <rect x="0" y="0" width="8" height="8" fill="currentColor" transform="rotate(45 4 4)" />
      </svg>
    </div>
  );
}
