// Layered radial burgundy glows — makes flat bands feel lit from within.
export default function GlowBlobs({ variant = "default" }: { variant?: "default" | "center" }) {
  if (variant === "center") {
    return (
      <div
        className="glow-burgundy"
        style={{ width: 700, height: 700, top: "-10%", left: "50%", transform: "translateX(-50%)" }}
        aria-hidden="true"
      />
    );
  }
  return (
    <>
      <div
        className="glow-burgundy"
        style={{ width: 500, height: 500, top: "-15%", left: "-10%" }}
        aria-hidden="true"
      />
      <div
        className="glow-burgundy"
        style={{ width: 420, height: 420, bottom: "-15%", right: "-8%" }}
        aria-hidden="true"
      />
    </>
  );
}
