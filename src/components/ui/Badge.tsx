const BADGES = {
  veg: { label: "Veg", className: "bg-emerald-900/40 text-emerald-300 border-emerald-700/40" },
  vegan: { label: "Vegan", className: "bg-emerald-950/40 text-emerald-200 border-emerald-800/40" },
  halal: { label: "Halal", className: "bg-gold/10 text-gold-bright border-gold/30" },
  spicy: { label: "Spicy", className: "bg-burgundy/30 text-red-300 border-burgundy/50" },
  signature: { label: "Signature", className: "bg-gold/20 text-gold border-gold/50" },
} as const;

export type BadgeKind = keyof typeof BADGES;

export default function Badge({ kind }: { kind: BadgeKind }) {
  const b = BADGES[kind];
  return (
    <span
      className={`inline-block text-[10px] uppercase tracking-wide font-montserrat font-semibold px-2 py-0.5 rounded-full border ${b.className}`}
    >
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
