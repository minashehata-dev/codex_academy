"use client";

import React, { useEffect } from "react";
import { RotateCcw, Home, TriangleAlert } from "lucide-react";
import { useI18n } from "@/context/LocaleContext";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { t } = useI18n();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="relative w-full max-w-xl mx-auto px-5 py-24 sm:py-28 text-center space-y-7">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 h-56 w-56 rounded-full bg-brand-gradient opacity-[0.18] blur-[100px]"
      />

      <span className="relative inline-flex items-center justify-center w-16 h-16 rounded-2xl border-gradient">
        <TriangleAlert className="w-7 h-7 text-brand-300" />
      </span>

      <div className="relative space-y-2.5">
        <h1 className="text-xl font-bold text-stone-50">{t("error.title")}</h1>
        <p className="text-sm text-stone-500 leading-7 max-w-sm mx-auto">
          {t("error.desc")}
        </p>
      </div>

      <div className="relative flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={reset}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-gradient text-white font-semibold text-sm hover:brightness-110 transition shadow-glow-brand"
        >
          <RotateCcw className="w-4 h-4" />
          {t("error.retry")}
        </button>
        <a
          href="/"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border-gradient text-sm font-medium text-stone-100 hover:brightness-125 transition"
        >
          <Home className="w-4 h-4" />
          {t("error.home")}
        </a>
      </div>
    </div>
  );
}
