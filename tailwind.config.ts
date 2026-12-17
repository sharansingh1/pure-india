import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        ink: "var(--ink)",
        "ink-2": "var(--ink-2)",
        line: "var(--line)",
        gold: "var(--gold)",
        "gold-bright": "var(--gold-bright)",
        "gold-deep": "var(--gold-deep)",
        "gold-light": "var(--gold-light)",
        burgundy: "var(--burgundy)",
        "burgundy-deep": "var(--burgundy-deep)",
        ivory: "var(--ivory)",
        muted: "var(--muted)",
        "red-accent": "var(--red-accent)",
        "card-bg": "var(--card-bg)",
      },
      fontFamily: {
        cinzel: ["var(--font-cinzel)"],
        cormorant: ["var(--font-cormorant)"],
        montserrat: ["var(--font-montserrat)"],
      },
    },
  },
  plugins: [],
};
export default config;
