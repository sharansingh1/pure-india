"use client";

import { motion, useReducedMotion } from "framer-motion";

// Slow-rotating gold mandala watermark — pure SVG, 60s rotation, ~5% opacity.
export default function Mandala({
  size = 600,
  opacity = 0.05,
  className = "",
}: {
  size?: number;
  opacity?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={`pointer-events-none ${className}`}
      style={{ opacity }}
      aria-hidden="true"
      animate={reduce ? undefined : { rotate: 360 }}
      transition={reduce ? undefined : { duration: 60, repeat: Infinity, ease: "linear" }}
    >
      <g fill="none" stroke="#C9A24D" strokeWidth="0.6">
        <circle cx="100" cy="100" r="92" />
        <circle cx="100" cy="100" r="78" />
        <circle cx="100" cy="100" r="64" />
        <circle cx="100" cy="100" r="40" />
        {Array.from({ length: 16 }).map((_, i) => (
          <g key={i} transform={`rotate(${i * 22.5} 100 100)`}>
            <line x1="100" y1="8" x2="100" y2="28" />
            <path d="M100 28 L96 40 L100 52 L104 40 Z" fill="#C9A24D" opacity="0.5" />
          </g>
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <g key={`petal-${i}`} transform={`rotate(${i * 45} 100 100)`}>
            <path
              d="M100 60 C 112 70, 112 90, 100 100 C 88 90, 88 70, 100 60 Z"
              opacity="0.4"
            />
          </g>
        ))}
      </g>
    </motion.svg>
  );
}
