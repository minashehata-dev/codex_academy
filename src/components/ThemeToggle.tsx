"use client";

import React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { useI18n } from "@/context/LocaleContext";

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`inline-flex items-center justify-center h-10 w-10 rounded-lg text-stone-400 hover:text-stone-100 hover:bg-edge/[0.06] transition-colors ${className}`}
      title={isDark ? t("theme.toLight") : t("theme.toDark")}
      aria-label={isDark ? t("theme.ariaLight") : t("theme.ariaDark")}
      aria-pressed={!isDark}
    >
      {isDark ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
    </button>
  );
}
