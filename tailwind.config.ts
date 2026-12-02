import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        /* خلفيات وأسطح (تتبدّل تلقائياً بين الدارك واللايت عبر متغيّرات CSS) */
        ink: {
          950: "rgb(var(--ink-950) / <alpha-value>)",
          900: "rgb(var(--ink-900) / <alpha-value>)",
          850: "rgb(var(--ink-850) / <alpha-value>)",
          800: "rgb(var(--ink-800) / <alpha-value>)",
          700: "rgb(var(--ink-700) / <alpha-value>)",
          600: "rgb(var(--ink-600) / <alpha-value>)",
          500: "rgb(var(--ink-500) / <alpha-value>)",
        },
        /* النصوص والرمادي (متغيّرات ليتبدّل مع الثيم) */
        stone: {
          50: "rgb(var(--stone-50) / <alpha-value>)",
          100: "rgb(var(--stone-100) / <alpha-value>)",
          200: "rgb(var(--stone-200) / <alpha-value>)",
          300: "rgb(var(--stone-300) / <alpha-value>)",
          400: "rgb(var(--stone-400) / <alpha-value>)",
          500: "rgb(var(--stone-500) / <alpha-value>)",
          600: "rgb(var(--stone-600) / <alpha-value>)",
          700: "rgb(var(--stone-700) / <alpha-value>)",
          800: "rgb(var(--stone-800) / <alpha-value>)",
          900: "rgb(var(--stone-900) / <alpha-value>)",
        },
        /* لون الحدود/الأسطح الخفيفة (أبيض في الدارك، داكن في اللايت) */
        edge: "rgb(var(--edge) / <alpha-value>)",
        /* اللون الأساسي للهوية (mint) */
        brand: {
          50: "#E6FBF3",
          200: "#A8F0D4",
          300: "#6EDFB8",
          400: "#38CF9F",
          500: "#1FC48D",
          600: "#14A87A",
          700: "#0F8A66",
          800: "#0C6B51",
        },
        /* لمسة دافئة للتقييمات */
        sand: {
          400: "#E7B84B",
          500: "#D8A637",
        },
      },
      fontFamily: {
        cairo: ["var(--font-cairo)", "sans-serif"],
      },
      backgroundImage: {
        /* التدرّج الأساسي للهوية: mint حيّ (تيركواز عميق → نعناعي فاتح) */
        "brand-gradient":
          "linear-gradient(135deg, #0F9E86 0%, #22C79B 46%, #63E7B7 100%)",
        "brand-gradient-soft":
          "linear-gradient(135deg, rgba(34,199,155,.32) 0%, rgba(15,158,134,.22) 100%)",
        /* لمعان خفيف أعلى البطاقات */
        "card-sheen":
          "linear-gradient(160deg, rgba(255,255,255,.07) 0%, rgba(255,255,255,0) 46%)",
        /* خط فاصل متدرّج */
        "hairline-gradient":
          "linear-gradient(to left, transparent, rgba(34,199,155,.9), rgba(99,231,183,.7), transparent)",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(0,0,0,.45), 0 10px 30px -16px rgba(0,0,0,.7)",
        card: "inset 0 1px 0 rgba(255,255,255,.03), 0 18px 40px -28px rgba(0,0,0,.9)",
        glow: "0 0 0 1px rgba(34,199,155,.45), 0 10px 34px -12px rgba(34,199,155,.55)",
        "glow-brand":
          "0 0 0 1px rgba(34,199,155,.45), 0 18px 48px -14px rgba(34,199,155,.7)",
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.125rem",
      },
    },
  },
  plugins: [
    /* يفعّل كلاسات مثل light:text-brand-700 عند وجود html.light */
    plugin(({ addVariant }) => {
      addVariant("light", "html.light &");
    }),
  ],
};

export default config;
