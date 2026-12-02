"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { GitCompare, X } from "lucide-react";
import { CourseItem } from "@/lib/types";
import { useCompare } from "@/context/CompareContext";
import { useI18n } from "@/context/LocaleContext";

function isFreeCourse(course: CourseItem): boolean {
  const p = Number(course.price);
  return !course.price || course.price === "0" || course.price === "0.0" || p === 0;
}

export default function CompareClient({ allCourses }: { allCourses: CourseItem[] }) {
  const { ids, ready, remove, clear } = useCompare();
  const { t } = useI18n();

  const selected = useMemo(
    () =>
      ids
        .map((id) => allCourses.find((c) => c.id === id || c.docId === id))
        .filter((c): c is CourseItem => Boolean(c)),
    [ids, allCourses]
  );

  if (!ready) {
    return (
      <div className="w-full max-w-6xl mx-auto px-5 sm:px-8 py-14 animate-pulse">
        <div className="h-8 w-56 rounded-xl bg-edge/[0.07]" />
        <div className="mt-8 h-64 rounded-2xl bg-edge/[0.05]" />
      </div>
    );
  }

  return (
    <div className="relative w-full max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-14 space-y-8">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-16 start-0 h-64 w-64 rounded-full bg-brand-gradient opacity-[0.25] blur-[110px]"
      />

      <div className="relative flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-gradient mb-1.5">
            {t("compare.kicker")}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-stone-50 tracking-tight">
            {t("compare.title")}
          </h1>
          <p className="text-sm text-stone-500 mt-2 max-w-xl">{t("compare.subtitle")}</p>
        </div>
        {selected.length > 0 && (
          <button
            type="button"
            onClick={clear}
            className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl border border-edge/[0.09] bg-edge/[0.03] text-sm text-stone-300 hover:text-white hover:bg-edge/[0.06] transition-colors"
          >
            <X className="w-4 h-4" />
            {t("compare.clear")}
          </button>
        )}
      </div>

      {selected.length < 2 ? (
        <div className="relative rounded-2xl border border-edge/[0.07] bg-ink-850/50 surface p-10 text-center space-y-4">
          <span className="inline-flex items-center justify-center w-14 h-14 rounded-2xl border-gradient">
            <GitCompare className="w-6 h-6 text-brand-300" />
          </span>
          <div className="space-y-1.5">
            <p className="text-stone-200 font-semibold">
              {selected.length === 0 ? t("compare.emptyTitle") : t("compare.needTwo")}
            </p>
            <p className="text-sm text-stone-500 max-w-sm mx-auto">
              {t("compare.emptyHint")}
            </p>
          </div>

          {selected.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              {selected.map((c) => (
                <span
                  key={c.docId}
                  className="inline-flex items-center gap-2 rounded-lg border border-edge/[0.08] bg-ink-800/60 px-3 py-1.5 text-sm text-stone-200"
                >
                  <span className="truncate max-w-[10rem]">{c.name}</span>
                  <button
                    type="button"
                    onClick={() => remove(c.id)}
                    aria-label={t("compare.remove")}
                    className="text-stone-500 hover:text-rose-400 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))}
            </div>
          )}

          <Link
            href="/courses"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-gradient text-white font-semibold text-sm hover:brightness-110 transition shadow-glow-brand"
          >
            {t("compare.browse")}
          </Link>
        </div>
      ) : (
        <div className="relative overflow-x-auto -mx-5 px-5">
          <table className="w-full min-w-[640px] border-separate border-spacing-0 text-sm">
            <thead>
              <tr>
                <th className="w-36 p-3" />
                {selected.map((c) => (
                  <th
                    key={c.docId}
                    className="p-3 align-top border-s border-edge/[0.07] first:border-s-0"
                  >
                    <div className="flex flex-col items-center gap-2.5">
                      <div className="relative w-full max-w-[11rem] h-24 rounded-xl overflow-hidden border border-edge/[0.07] bg-ink-800">
                        {c.image ? (
                          <img
                            src={c.image}
                            alt={c.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-xs text-stone-500">
                            {t("card.noImage")}
                          </div>
                        )}
                      </div>
                      <Link
                        href={`/courses/${encodeURIComponent(c.id)}`}
                        className="text-sm font-semibold text-stone-100 hover:text-brand-300 transition-colors line-clamp-2 text-center"
                      >
                        {c.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => remove(c.id)}
                        aria-label={t("compare.remove")}
                        className="inline-flex items-center gap-1 text-xs text-stone-500 hover:text-rose-400 transition-colors"
                      >
                        <X className="w-3.5 h-3.5" />
                        {t("compare.remove")}
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-edge/[0.06]">
                <th className="text-start p-3 align-top text-stone-500 font-medium">
                  {t("compare.row.price")}
                </th>
                {selected.map((c) => (
                  <td
                    key={c.docId}
                    className="p-3 text-center align-top text-stone-100 font-semibold border-s border-edge/[0.07] first:border-s-0"
                  >
                    {isFreeCourse(c)
                      ? t("common.free")
                      : t("common.priceEgp", { price: c.price })}
                  </td>
                ))}
              </tr>
              <tr className="border-t border-edge/[0.06]">
                <th className="text-start p-3 align-top text-stone-500 font-medium">
                  {t("compare.row.lessons")}
                </th>
                {selected.map((c) => (
                  <td
                    key={c.docId}
                    className="p-3 text-center align-top text-stone-200 border-s border-edge/[0.07] first:border-s-0"
                  >
                    {c.lessonsCount}
                  </td>
                ))}
              </tr>
              <tr className="border-t border-edge/[0.06]">
                <th className="text-start p-3 align-top text-stone-500 font-medium">
                  {t("compare.row.duration")}
                </th>
                {selected.map((c) => (
                  <td
                    key={c.docId}
                    className="p-3 text-center align-top text-stone-200 border-s border-edge/[0.07] first:border-s-0"
                  >
                    {c.time || t("common.flexible")}
                  </td>
                ))}
              </tr>
              <tr className="border-t border-edge/[0.06]">
                <th className="text-start p-3 align-top text-stone-500 font-medium">
                  {t("compare.row.views")}
                </th>
                {selected.map((c) => (
                  <td
                    key={c.docId}
                    className="p-3 text-center align-top text-stone-200 border-s border-edge/[0.07] first:border-s-0"
                  >
                    {c.value || "0"}
                  </td>
                ))}
              </tr>
              <tr className="border-t border-edge/[0.06]">
                <th className="text-start p-3 align-top text-stone-500 font-medium">
                  {t("compare.row.description")}
                </th>
                {selected.map((c) => (
                  <td
                    key={c.docId}
                    className="p-3 align-top border-s border-edge/[0.07] first:border-s-0"
                  >
                    <p className="text-start text-stone-400 leading-7 line-clamp-6">
                      {c.description}
                    </p>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
