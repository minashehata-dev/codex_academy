"use client";

import React from "react";
import Link from "next/link";
import { GitCompare, X } from "lucide-react";
import { useCompare } from "@/context/CompareContext";
import { useI18n } from "@/context/LocaleContext";

export default function CompareBar() {
  const { ids, clear } = useCompare();
  const { t } = useI18n();

  if (ids.length === 0) return null;

  const canCompare = ids.length >= 2;

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2.5rem)] max-w-md flex items-center gap-2.5 rounded-2xl border border-edge/[0.1] bg-ink-800/95 backdrop-blur px-3.5 py-2.5 shadow-soft">
      <span className="inline-flex items-center gap-2 text-sm text-stone-200 min-w-0">
        <GitCompare className="w-4 h-4 text-brand-300 shrink-0" />
        <span className="truncate">{t("compare.bar", { n: ids.length })}</span>
      </span>

      <div className="flex items-center gap-2 ms-auto shrink-0">
        {canCompare ? (
          <Link
            href="/compare"
            className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-lg bg-brand-gradient text-white text-sm font-semibold hover:brightness-110 transition shadow-glow-brand"
          >
            {t("compare.go")}
          </Link>
        ) : (
          <span className="text-xs text-stone-500 hidden sm:inline">
            {t("compare.needTwo")}
          </span>
        )}
        <button
          type="button"
          onClick={clear}
          aria-label={t("compare.clear")}
          title={t("compare.clear")}
          className="inline-flex items-center justify-center h-9 w-9 rounded-lg text-stone-400 hover:text-stone-100 hover:bg-edge/[0.06] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
