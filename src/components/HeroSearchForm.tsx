"use client";

import React from "react";
import { Search } from "lucide-react";
import { useI18n } from "@/context/LocaleContext";

export default function HeroSearchForm() {
  const { t } = useI18n();

  return (
    <form
      action="/courses"
      method="GET"
      className="flex items-center gap-2 max-w-md"
    >
      <div className="flex items-center gap-2 flex-1 border border-edge/[0.09] bg-ink-850/70 rounded-xl px-3.5 focus-within:border-brand-500/60 transition-colors">
        <Search className="w-4 h-4 text-stone-500 shrink-0" />
        <input
          type="text"
          name="q"
          aria-label={t("home.searchAria")}
          placeholder={t("home.searchPlaceholder")}
          className="w-full bg-transparent text-sm text-stone-100 placeholder:text-stone-500 focus:outline-none py-3"
        />
      </div>
      <button
        type="submit"
        className="px-5 py-3 rounded-xl bg-brand-gradient text-white text-sm font-semibold hover:brightness-110 transition shrink-0 shadow-glow-brand"
      >
        {t("home.search")}
      </button>
    </form>
  );
}
