import CornerFlourish from "./CornerFlourish";

// Mughal arch frame: double gold border + inner glow, with paisley corners.
// Wrap any image/media in this to get the "royal" treatment consistently.
// Pass rounded={false} for a flat rectangular frame (e.g. a map embed or a
// gallery grid) — it gets the same gold border/glow, just not arch-shaped.
export default function ArchFrame({
  children,
  className = "",
  rounded = true,
}: {
  children: React.ReactNode;
  className?: string;
  rounded?: boolean;
}) {
  return (
    <div className={`relative ${className}`}>
      <div className={`relative ${rounded ? "arch-frame" : "rounded-sm overflow-hidden"}`}>
        {children}
      </div>
      <div className={rounded ? "arch-frame-border" : "arch-frame-border-flat"} />
      <CornerFlourish corner="top-left" />
      <CornerFlourish corner="top-right" />
      <CornerFlourish corner="bottom-left" />
      <CornerFlourish corner="bottom-right" />
    </div>
  );
}
