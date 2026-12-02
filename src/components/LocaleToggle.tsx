"use client";

import React from "react";
import { Languages } from "lucide-react";
import { useI18n } from "@/context/LocaleContext";

export default function LocaleToggle({ className = "" }: { className?: string }) {
  const { locale, toggleLocale, t } = useI18n();

  return (
    <button
      type="button"
      onClick={toggleLocale}
      className={`inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-lg text-sm font-semibold text-stone-400 hover:text-stone-100 hover:bg-edge/[0.06] transition-colors ${className}`}
      title={t("locale.aria")}
      aria-label={t("locale.aria")}
    >
      <Languages className="w-[18px] h-[18px]" />
      <span className="leading-none">{locale === "ar" ? "EN" : "ع"}</span>
    </button>
  );
}
