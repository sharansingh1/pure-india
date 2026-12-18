import JaliBackground from "@/components/ornaments/JaliBackground";
import GlowBlobs from "@/components/ornaments/GlowBlobs";
import ScallopDivider from "@/components/ornaments/ScallopDivider";

type Variant = "ink" | "ink-jali" | "burgundy";

const BG: Record<Variant, string> = {
  ink: "bg-ink",
  "ink-jali": "bg-ink",
  burgundy: "bg-burgundy-deep",
};

export default function Section({
  variant = "ink",
  children,
  className = "",
  id,
  scallops = true,
}: {
  variant?: Variant;
  children: React.ReactNode;
  className?: string;
  id?: string;
  scallops?: boolean;
}) {
  const scallopColor = BG[variant] === "bg-ink" ? "var(--ink)" : "var(--burgundy-deep)";
  return (
    <section id={id} className={`relative overflow-hidden py-20 ${BG[variant]} ${className}`}>
      {scallops && (
        <>
          <ScallopDivider position="top" color={scallopColor} />
          <ScallopDivider position="bottom" color={scallopColor} />
        </>
      )}
      {variant === "ink-jali" && <JaliBackground opacity={0.05} />}
      {variant === "burgundy" && (
        <>
          <JaliBackground opacity={0.07} />
          <GlowBlobs />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
        </>
      )}
      <div className="relative z-10">{children}</div>
    </section>
  );
}
