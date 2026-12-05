"use client";

import React from "react";
import { Search } from "lucide-react";
import { useI18n } from "@/context/LocaleContext";

export default function HeroSearchForm() {
  const { t } = useI18n();

  return (
    <form action="/courses" method="GET" className="max-w-md">
      <div className="flex items-center gap-2 rounded-2xl border border-edge/[0.1] bg-ink-850/70 p-1.5 ps-4 focus-within:border-brand-500/60 focus-within:ring-2 focus-within:ring-brand-500/20 transition-all">
        <Search className="w-4 h-4 text-stone-500 shrink-0" />
        <input
          type="text"
          name="q"
          aria-label={t("home.searchAria")}
          placeholder={t("home.searchPlaceholder")}
          className="h-10 w-full min-w-0 bg-transparent text-sm text-stone-100 placeholder:text-stone-500 focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center h-10 px-5 rounded-xl bg-brand-gradient text-white text-sm font-semibold hover:brightness-110 transition shrink-0"
        >
          {t("home.search")}
        </button>
      </div>
    </form>
  );
}
