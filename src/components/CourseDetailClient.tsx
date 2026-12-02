"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Lock, ChevronLeft, ChevronDown, Clock, PlayCircle, Eye, Share2, GitCompare } from "lucide-react";
import { CourseItem } from "@/lib/types";
import { useAuth } from "@/context/AuthContext";
import { useI18n } from "@/context/LocaleContext";
import { useCompare } from "@/context/CompareContext";

export default function CourseDetailClient({ course }: { course: CourseItem }) {
  const { subscribedIds, favoriteIds, toggleFavorite } = useAuth();
  const { t } = useI18n();
  const { has: inCompareList, toggle: toggleCompare } = useCompare();
  const inCompare = inCompareList(course.id);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [expandedDesc, setExpandedDesc] = useState(false);

  const isSubscribed =
    subscribedIds.has(course.id) || subscribedIds.has(course.docId);
  const isFavorited =
    favoriteIds.has(course.id) || favoriteIds.has(course.docId);

  const handleFav = async () => {
    const res = await toggleFavorite(course.id);
    if (res.key) {
      setToastMsg(t(res.key));
      setTimeout(() => setToastMsg(null), 3000);
    }
  };

  const handleCompare = () => {
    const res = toggleCompare(course.id);
    const key =
      res === "added"
        ? "compare.added"
        : res === "removed"
        ? "compare.removedMsg"
        : "compare.max";
    setToastMsg(t(key));
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({ title: course.name, text: course.description, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setToastMsg(t("detail.copied"));
      setTimeout(() => setToastMsg(null), 3000);
    } catch {
      // ألغى المستخدم المشاركة أو فشل النسخ
    }
  };

  return (
    <div className="relative w-full max-w-6xl mx-auto px-5 sm:px-8 py-10 lg:py-14 space-y-8">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-16 right-0 h-64 w-64 rounded-full bg-brand-gradient opacity-[0.3] blur-[110px]"
      />
      {toastMsg && (
        <div className="fixed bottom-5 left-5 z-50 bg-ink-800 border border-edge/[0.09] text-stone-100 text-sm px-4 py-3 rounded-xl shadow-soft">
          {toastMsg}
        </div>
      )}

      <nav className="flex items-center gap-2 text-sm text-stone-500">
        <Link href="/courses" className="hover:text-stone-200 transition-colors">
          {t("detail.courses")}
        </Link>
        <ChevronLeft className="w-3.5 h-3.5 ltr:rotate-180" />
        <span className="text-stone-300 truncate max-w-[60vw]">{course.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-10 items-start">
        <div className="space-y-10">
          <div>
            {course.image && (
              <div className="h-56 sm:h-72 lg:h-80 w-full rounded-2xl overflow-hidden mb-6 relative border-gradient shadow-card">
                <img
                  src={course.image}
                  alt={course.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-ink-950/10 to-transparent" />
                {isSubscribed && (
                  <span className="absolute top-3 start-3 px-2.5 py-1 rounded-lg bg-brand-gradient backdrop-blur text-white text-xs font-semibold ring-1 ring-white/20">
                    {t("card.subscribed")}
                  </span>
                )}
              </div>
            )}

            <div className="flex items-start justify-between gap-4">
              <h1 className="text-2xl sm:text-3xl font-bold text-stone-50 leading-snug tracking-tight">
                {course.name}
              </h1>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={handleShare}
                  className="p-2.5 rounded-xl border border-edge/[0.09] bg-edge/[0.03] text-stone-400 hover:text-stone-100 hover:bg-edge/[0.06] transition-colors"
                  title={t("detail.share")}
                  aria-label={t("detail.share")}
                >
                  <Share2 className="w-5 h-5" />
                </button>
                <button
                  onClick={handleCompare}
                  className={`p-2.5 rounded-xl border transition-colors ${
                    inCompare
                      ? "border-transparent bg-brand-gradient text-white"
                      : "border-edge/[0.09] bg-edge/[0.03] text-stone-400 hover:text-stone-100 hover:bg-edge/[0.06]"
                  }`}
                  title={inCompare ? t("compare.remove") : t("compare.add")}
                  aria-label={inCompare ? t("compare.remove") : t("compare.add")}
                >
                  <GitCompare className="w-5 h-5" />
                </button>
                <button
                  onClick={handleFav}
                  className="p-2.5 rounded-xl border border-edge/[0.09] bg-edge/[0.03] text-stone-400 hover:text-stone-100 hover:bg-edge/[0.06] transition-colors"
                  title={t("detail.addFav")}
                  aria-label={t("detail.addFav")}
                >
                  <Heart
                    className={`w-5 h-5 ${
                      isFavorited ? "fill-rose-400 text-rose-400" : ""
                    }`}
                  />
                </button>
              </div>
            </div>

            <p
              className={`mt-4 text-base text-stone-400 leading-8 whitespace-pre-line ${
                expandedDesc ? "" : "line-clamp-4"
              }`}
            >
              {course.description}
            </p>
            {course.description.length > 220 && (
              <button
                onClick={() => setExpandedDesc((v) => !v)}
                className="mt-2 inline-flex items-center gap-1 text-sm text-brand-300 hover:text-brand-200 transition-colors"
              >
                {expandedDesc ? t("detail.showLess") : t("detail.readMore")}
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    expandedDesc ? "rotate-180" : ""
                  }`}
                />
              </button>
            )}

            <dl className="mt-6 flex flex-wrap gap-3 text-sm">
              <div className="inline-flex items-center gap-2 rounded-xl border border-edge/[0.07] bg-ink-850/60 px-3.5 py-2">
                <Clock className="w-4 h-4 text-brand-300" />
                <dt className="text-stone-500">{t("detail.duration")}</dt>
                <dd className="text-stone-200">{course.time || t("common.flexible")}</dd>
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl border border-edge/[0.07] bg-ink-850/60 px-3.5 py-2">
                <PlayCircle className="w-4 h-4 text-brand-300" />
                <dt className="text-stone-500">{t("detail.lessons")}</dt>
                <dd className="text-stone-200">{course.lessonsCount}</dd>
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl border border-edge/[0.07] bg-ink-850/60 px-3.5 py-2">
                <Eye className="w-4 h-4 text-brand-300" />
                <dt className="text-stone-500">{t("detail.views")}</dt>
                <dd className="text-stone-200">{course.value || "0"}</dd>
              </div>
            </dl>
          </div>

          <div className="space-y-4">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-lg font-semibold text-stone-50">{t("detail.content")}</h2>
              {!isSubscribed && (
                <span className="text-xs text-stone-500 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5" />
                  {t("detail.previewOnly")}
                </span>
              )}
            </div>

            {course.lessons.length === 0 ? (
              <p className="text-sm text-stone-500 rounded-2xl border border-edge/[0.07] p-6">
                {t("detail.noLessons")}
              </p>
            ) : (
              <div className="rounded-2xl border border-edge/[0.07] bg-ink-850/50 surface overflow-hidden divide-y divide-edge/[0.05]">
                {course.lessons.map((lesson, idx) => (
                  <details key={`${lesson.title}-${idx}`} className="group">
                    <summary className="flex items-center gap-3 px-4 py-3.5 cursor-pointer list-none [&::-webkit-details-marker]:hidden hover:bg-edge/[0.02] transition-colors">
                      <span className="w-6 h-6 rounded-lg bg-edge/[0.04] text-xs font-semibold text-stone-400 flex items-center justify-center tabular-nums shrink-0">
                        {idx + 1}
                      </span>
                      <span className="text-sm text-stone-200 flex-1">
                        {lesson.title}
                      </span>
                      {!isSubscribed && (
                        <Lock className="w-3.5 h-3.5 text-stone-600 shrink-0" />
                      )}
                      {lesson.description && (
                        <ChevronDown className="w-4 h-4 text-stone-500 shrink-0 transition-transform group-open:rotate-180" />
                      )}
                    </summary>
                    {lesson.description && (
                      <p className="px-4 pb-4 text-xs text-stone-500 leading-6">
                        {lesson.description}
                      </p>
                    )}
                  </details>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
