import JaliBackground from "@/components/ornaments/JaliBackground";
import Mandala from "@/components/ornaments/Mandala";
import Eyebrow from "@/components/ornaments/Eyebrow";
import SectionDivider from "@/components/ornaments/SectionDivider";

// Shared "page header band" used on every secondary page: jali texture,
// a watermark mandala, an eyebrow label, a metallic H1, and a divider.
// Keeps every page feeling like the same royal space as the home page.
export default function PageHero({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="relative isolate overflow-hidden bg-ink-2 border-b border-line pb-10 pt-4">
      <JaliBackground opacity={0.05} />
      <div className="absolute -right-24 -top-24 w-[420px] h-[420px] overflow-hidden pointer-events-none opacity-60">
        <Mandala size={420} opacity={0.06} />
      </div>
      <div className="container mx-auto px-4 relative">
        {eyebrow && <Eyebrow className="justify-start mb-3">{eyebrow}</Eyebrow>}
        <h1 className="font-cinzel text-3xl md:text-5xl gold-metal-text font-bold max-w-3xl">
          {title}
        </h1>
        {subtitle && (
          <p className="font-accent text-lg md:text-xl text-gold-bright mt-3 max-w-2xl">
            {subtitle}
          </p>
        )}
        <SectionDivider align="left" className="mt-6" />
      </div>
    </div>
  );
}
