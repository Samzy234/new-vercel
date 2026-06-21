import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink:    "#0E0E0F",
        paper:  "#F4F2EE",
        paper2: "#EDEBE7",
        stone:  "#C8BFB0",
        accent: "#3B5BDB",
        amber:  "#B5863A",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body:    ["var(--font-inter)", "sans-serif"],
        mono:    ["var(--font-jetbrains)", "monospace"],
      },
      borderRadius: {
        DEFAULT: "2px",
      },
      transitionTimingFunction: {
        ease:    "cubic-bezier(0.25, 0.1, 0.25, 1)",
        "ease-out": "cubic-bezier(0, 0, 0.2, 1)",
      },
      backgroundImage: {
        "grid-ink": "linear-gradient(rgba(14,14,15,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(14,14,15,0.04) 1px, transparent 1px)",
        "grid-white": "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "64px 64px",
      },
    },
  },
  plugins: [],
};

export default config;
