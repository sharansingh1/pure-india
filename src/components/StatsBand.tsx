import StatCounter from "./ornaments/StatCounter";
import SectionDivider from "./ornaments/SectionDivider";
import JaliBackground from "./ornaments/JaliBackground";

export interface StatItem {
  value?: number;
  suffix?: string;
  prefix?: string;
  label: string;
  text?: string; // for non-numeric stats, e.g. "Stage & Backstage"
}

export default function StatsBand({ stats }: { stats: StatItem[] }) {
  return (
    <section className="relative py-16 bg-ink-2 border-y border-line overflow-hidden">
      <JaliBackground opacity={0.05} />
      <div className="container mx-auto px-4 relative">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s) =>
            s.text ? (
              <div key={s.label} className="text-center">
                <div className="gold-metal-text font-cinzel text-2xl sm:text-3xl font-bold leading-tight">
                  {s.text}
                </div>
                <p className="text-muted font-montserrat text-xs uppercase tracking-widest mt-2">
                  {s.label}
                </p>
              </div>
            ) : (
              <StatCounter
                key={s.label}
                value={s.value ?? 0}
                suffix={s.suffix}
                prefix={s.prefix}
                label={s.label}
              />
            )
          )}
        </div>
        <SectionDivider className="mt-10" />
      </div>
    </section>
  );
}
