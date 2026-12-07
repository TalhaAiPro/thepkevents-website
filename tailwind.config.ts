import type { Config } from "tailwindcss";

/**
 * The PK Events color palette
 * - ink    (Deep Navy)   #0B1F3A  -> headings, dark sections, trust
 * - brand  (Amber Gold)  #F5A524  -> highlights, price badges, "festive" event feel
 * - cream  (Warm Cream)  #FFF8EC  -> soft page backgrounds
 * - wa     (WhatsApp Green, darkened for AA contrast) #15803D
 * Sab colors WCAG AA contrast ke hisaab se chune gaye hain (white text sirf ink/wa par).
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B1F3A",
          700: "#16305A",
          600: "#23406F",
          100: "#E6ECF5",
        },
        brand: {
          DEFAULT: "#F5A524",
          600: "#D98A0B",
          700: "#9A5B00",
          100: "#FEF0D4",
          50: "#FFF8EC",
        },
        cream: "#FFF8EC",
        wa: {
          DEFAULT: "#15803D",
          700: "#116A32",
          50: "#ECFDF3",
        },
      },
      fontFamily: {
        sans: [
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "Noto Sans",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 1px 2px rgba(11,31,58,0.06), 0 8px 24px rgba(11,31,58,0.08)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
