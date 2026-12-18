// Circular gold-metallic "wax seal" badge — used for prices and small callouts.
export default function GoldSeal({
  size = 96,
  className = "",
  children,
}: {
  size?: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`gold-seal ${className}`}
      style={{ width: size, height: size }}
    >
      {children}
    </div>
  );
}
