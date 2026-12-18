import CornerFlourish from "./CornerFlourish";

// Mughal arch frame: double gold border + inner glow, with paisley corners.
// Wrap any image/media in this to get the "royal" treatment consistently.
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
      <div className={`arch-frame-border ${rounded ? "" : "rounded-sm"}`} />
      <CornerFlourish corner="top-left" />
      <CornerFlourish corner="top-right" />
      <CornerFlourish corner="bottom-left" />
      <CornerFlourish corner="bottom-right" />
    </div>
  );
}
