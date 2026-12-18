"use client";

import { motion, useReducedMotion } from "framer-motion";

// A soft plane silhouette that occasionally drifts across a frame —
// a quiet nod to the runway view. Pauses entirely for reduced motion.
export default function PlaneSilhouette({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return null;

  return (
    <motion.svg
      viewBox="0 0 64 24"
      width="64"
      height="24"
      className={`absolute pointer-events-none text-ivory/70 ${className}`}
      initial={{ x: "-10%", opacity: 0 }}
      animate={{ x: "340%", opacity: [0, 0.6, 0.6, 0] }}
      transition={{
        duration: 14,
        repeat: Infinity,
        repeatDelay: 10,
        ease: "linear",
        times: [0, 0.08, 0.85, 1],
      }}
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M32 2 L35 10 L58 14 L58 17 L35 15 L33 21 L40 24 L40 25.5 L24 25.5 L24 24 L29 21 L27 15 L4 17 L4 14 L27 10 Z"
      />
    </motion.svg>
  );
}
