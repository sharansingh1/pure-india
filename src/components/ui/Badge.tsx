const BADGES = {
  veg: { label: "Veg", dot: "bg-emerald-400" },
  vegan: { label: "Vegan", dot: "bg-emerald-300" },
  halal: { label: "Halal", dot: "bg-gold" },
  spicy: { label: "Spicy", dot: "bg-red-400" },
  signature: { label: "Signature", dot: "bg-gold-bright" },
} as const;

export type BadgeKind = keyof typeof BADGES;

// Tiny gold-outline pill — a small colored dot carries the meaning,
// everything else stays in the same restrained gold system.
export default function Badge({ kind }: { kind: BadgeKind }) {
  const b = BADGES[kind];
  return (
    <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-wide font-montserrat font-semibold px-2.5 py-0.5 rounded-full border border-gold/40 text-gold-bright bg-black/30">
      <span className={`w-1.5 h-1.5 rounded-full ${b.dot}`} />
      {b.label}
    </span>
  );
}

export function DishBadges({
  isVegetarian,
  isVegan,
  isHalal,
  isSpicy,
  isSignature,
}: {
  isVegetarian?: boolean;
  isVegan?: boolean;
  isHalal?: boolean;
  isSpicy?: boolean;
  isSignature?: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {isSignature && <Badge kind="signature" />}
      {isVegan ? <Badge kind="vegan" /> : isVegetarian ? <Badge kind="veg" /> : null}
      {isHalal && <Badge kind="halal" />}
      {isSpicy && <Badge kind="spicy" />}
    </div>
  );
}
